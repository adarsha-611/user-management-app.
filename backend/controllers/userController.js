
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../config/cloudinary.js";

// GET USER PROFILE
export const getUserProfile = async (req, res) => {
    try {
        console.log("========== GET USER PROFILE ==========");
        console.log("Decoded JWT:", req.user);
        console.log("JWT User ID:", req.user?.userId);

        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: "User ID missing from authentication token"
            });
        }

        const user = await User.findById(userId)
            .select("-password");

        console.log("MongoDB User:", user);

        if (!user) {
            return res.status(404).json({
                message: "User not found in database",
                userId
            });
        }

        return res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// UPDATE USER PROFILE
export const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user?.userId;
        const { name, email } = req.body;

        if (!userId) {
            return res.status(401).json({
                message: "User ID missing from authentication token"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (email && email.trim().toLowerCase() !== user.email) {
            const normalizedEmail = email.trim().toLowerCase();

            const existingUser = await User.findOne({
                email: normalizedEmail,
                _id: { $ne: user._id }
            });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email already registered"
                });
            }

            user.email = normalizedEmail;
        }

        if (name) {
            user.name = name.trim();
        }

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                profileImage: user.profileImage
            }
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// CHANGE PASSWORD
export const changePassword = async (req, res) => {
    try {
        const userId = req.user?.userId;
        const { currentPassword, newPassword } = req.body;

        if (!userId) {
            return res.status(401).json({
                message: "User ID missing from authentication token"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Current password is incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        return res.status(200).json({
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("Change password error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// UPLOAD PROFILE IMAGE
export const uploadUserProfileImage = async (req, res) => {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: "User ID missing from authentication token"
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "user-management/profile-images",
                    resource_type: "image"
                },
                (error, result) => {
                    if (error) {
                        return reject(error);
                    }

                    resolve(result);
                }
            );

            stream.end(req.file.buffer);
        });

        user.profileImage = uploadResult.secure_url;

        await user.save();

        return res.status(200).json({
            message: "Profile image uploaded successfully",
            profileImage: user.profileImage
        });

    } catch (error) {
        console.error("Profile image upload error:", error);

        return res.status(500).json({
            message: "Profile image upload failed"
        });
    }
};
