
import User from "../models/User.js";
import bcrypt from "bcryptjs";




export const getAdminDashboard = async (req, res) => {
    try {
        // Get total number of users
        const totalUsers = await User.countDocuments();

        // Get regular users count
        const regularUsers = await User.countDocuments({
            role: "user"
        });

        // Get admin users count
        const admins = await User.countDocuments({
            role: "admin"
        });

        // Get the 5 most recently registered users
        const recentUsers = await User.find()
            .select("-password")
            .sort({ createdAt: -1 })
            .limit(5);

        res.status(200).json({
            message: "Admin dashboard data fetched successfully",

            admin: {
                id: req.user.userId,
                role: req.user.role
            },

            stats: {
                totalUsers,
                regularUsers,
                admins
            },

            recentUsers
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch admin dashboard data",
            error: error.message
        });
    }
};;



export const getAllUsers = async (req, res) => {
    try {
        const search = req.query.search?.trim() || "";

        const requestedPage = Math.max(
            1,
            parseInt(req.query.page, 10) || 1
        );

        const limit = 6;

        let filter = {};

        if (search) {
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter = {
                $or: [
                    { name: { $regex: safeSearch, $options: "i" } },
                    { email: { $regex: safeSearch, $options: "i" } }
                ]
            };
        }

        // Get total matching users
        const totalUsers = await User.countDocuments(filter);

        // Calculate total pages
        const totalPages = Math.max(
            1,
            Math.ceil(totalUsers / limit)
        );

        // Prevent requesting a page beyond the available pages
        const currentPage = Math.min(requestedPage, totalPages);

        // Calculate how many users to skip
        const skip = (currentPage - 1) * limit;

        // Fetch users for the current page
        const users = await User.find(filter)
            .select("-password")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res
            .status(200)
            .set("Cache-Control", "no-store")
            .json({
                message: "Users fetched successfully",
                users,
                pagination: {
                    currentPage,
                    totalPages,
                    totalUsers,
                    limit
                }
            });

    } catch (error) {
        console.error("Get users error:", error);

        return res.status(500).json({
            message: "Failed to fetch users",
            error: error.message
        });
    }
};





// ADD USER
export const addUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                profileImage: newUser.profileImage
            }
        });

    } catch (error) {
        console.error("Add user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



// UPDATE USER
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (email && email !== user.email) {
            const existingUser = await User.findOne({
                email,
                _id: { $ne: id }
            });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email already registered"
                });
            }

            user.email = email;
        }

        if (name !== undefined) {
            user.name = name;
        }

        if (role !== undefined) {
            user.role = role;
        }

        await user.save();

        return res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                profileImage: user.profileImage
            }
        });

    } catch (error) {
        console.error("Update user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};



// DELETE USER
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (id === req.user.userId) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error("Delete user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};