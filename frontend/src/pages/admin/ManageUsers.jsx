
import { useEffect, useState } from "react";
import api from "../../services/api";
import "../../styles/admin.css";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [deleteUserTarget, setDeleteUserTarget] = useState(null);

    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "user"
    });

    // Fetch users with search and pagination
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                `/admin/users?search=${encodeURIComponent(search)}&page=${currentPage}`
            );

            setUsers(response.data.users || []);

            setTotalPages(response.data.pagination.totalPages);
            setTotalUsers(response.data.pagination.totalUsers);

            if (response.data.pagination.currentPage !== currentPage) {
                setCurrentPage(response.data.pagination.currentPage);
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch users"
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch whenever search or page changes
    useEffect(() => {
        fetchUsers();
    }, [search, currentPage]);

    // Handle form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Open Add User modal
    const handleAddUser = () => {
        setEditingUser(null);

        setFormData({
            name: "",
            email: "",
            password: "",
            role: "user"
        });

        setError("");
        setSuccess("");
        setShowModal(true);
    };

    // Open Edit User modal
    const handleEditUser = (user) => {
        setEditingUser(user);

        setFormData({
            name: user.name || "",
            email: user.email || "",
            password: "",
            role: user.role || "user"
        });

        setError("");
        setSuccess("");
        setShowModal(true);
    };

    // Close form modal
    const closeModal = () => {
        setShowModal(false);
        setEditingUser(null);
        setError("");
    };

    // Add or update user
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            if (editingUser) {
                await api.put(
                    `/admin/users/${editingUser._id}`,
                    {
                        name: formData.name,
                        email: formData.email,
                        role: formData.role
                    }
                );

                setSuccess("User updated successfully");

            } else {
                await api.post("/admin/users", formData);

                setSuccess("User added successfully");
            }

            const isAddingUser = !editingUser;

            closeModal();

            if (isAddingUser && currentPage !== 1) {
                setCurrentPage(1);
            } else {
                await fetchUsers();
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    // Open custom delete confirmation
    const handleDeleteClick = (user) => {
        setDeleteUserTarget(user);
        setError("");
    };

    // Confirm and delete user
    const handleConfirmDelete = async () => {
        if (!deleteUserTarget) return;

        try {
            setDeleting(true);
            setError("");
            setSuccess("");

            await api.delete(
                `/admin/users/${deleteUserTarget._id}`
            );

            setSuccess("User deleted successfully");
            setDeleteUserTarget(null);

            // Move to previous page if current page becomes empty
            if (users.length === 1 && currentPage > 1) {
                setCurrentPage(prev => prev - 1);
            } else {
                await fetchUsers();
            }

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete user"
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="manage-users-page">

            {/* Page Header */}
            <div className="manage-users-header">
                <div>
                    <span className="admin-eyebrow">
                        USER MANAGEMENT
                    </span>

                    <h1>Manage Users</h1>

                    <p>
                        View, add, update and manage platform users.
                    </p>
                </div>

                <button
                    className="add-user-button"
                    onClick={handleAddUser}
                >
                    + Add New User
                </button>
            </div>

            {/* Search */}
            <div className="users-toolbar">
                <div className="users-search">
                    <span>⌕</span>

                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>

                <span className="users-count">
                    {totalUsers} users found
                </span>
            </div>

            {/* Notifications */}
            {error && !showModal && (
                <div className="users-message error">
                    {error}
                </div>
            )}

            {success && (
                <div className="users-message success">
                    {success}
                </div>
            )}

            {/* Users Table */}
            <div className="manage-users-table-card">

                {loading ? (
                    <div className="admin-loading">
                        Loading users...
                    </div>
                ) : users.length === 0 ? (
                    <div className="admin-empty">
                        No users found.
                    </div>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-users-table">
                            <thead>
                                <tr>
                                    <th>USER</th>
                                    <th>EMAIL</th>
                                    <th>ROLE</th>
                                    <th>JOINED DATE</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user) => (
                                    <tr key={user._id}>
                                        <td>
                                            <div className="admin-table-user">
                                                <div className="admin-table-avatar">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </div>

                                                <strong>{user.name}</strong>
                                            </div>
                                        </td>

                                        <td>{user.email}</td>

                                        <td>
                                            <span className={`admin-role ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>

                                        <td>
                                            {new Date(
                                                user.createdAt
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>
                                            <div className="user-actions">
                                                <button
                                                    className="edit-user-button"
                                                    onClick={() => handleEditUser(user)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-user-button"
                                                    onClick={() => handleDeleteClick(user)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>

            {/* Pagination */}
            {!loading && totalUsers > 0 && (
                <div className="users-pagination">

                    <span className="pagination-info">
                        Showing {(currentPage - 1) * 6 + 1}
                        {" - "}
                        {Math.min(currentPage * 6, totalUsers)}
                        {" of "}
                        {totalUsers} users
                    </span>

                    <div className="pagination-buttons">

                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                        >
                            Previous
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                type="button"
                                key={page}
                                className={
                                    currentPage === page
                                        ? "active"
                                        : ""
                                }
                                onClick={() => setCurrentPage(page)}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                        >
                            Next
                        </button>

                    </div>
                </div>
            )}

            {/* Add / Edit Modal */}
            {showModal && (
                <div className="user-modal-overlay">
                    <div className="user-modal">

                        <div className="user-modal-header">
                            <div>
                                <h2>
                                    {editingUser ? "Edit User" : "Add New User"}
                                </h2>

                                <p>
                                    {editingUser
                                        ? "Update user information"
                                        : "Enter details to create a new user"}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="modal-close-button"
                                onClick={closeModal}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="user-form-group">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>

                            <div className="user-form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email address"
                                    required
                                />
                            </div>

                            {!editingUser && (
                                <div className="user-form-group">
                                    <label>Password</label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter password"
                                        minLength="6"
                                        required
                                    />
                                </div>
                            )}

                            <div className="user-form-group">
                                <label>User Role</label>

                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            {error && (
                                <div className="users-message error">
                                    {error}
                                </div>
                            )}

                            <div className="user-modal-actions">
                                <button
                                    type="button"
                                    className="cancel-user-button"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="save-user-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : editingUser
                                            ? "Save Changes"
                                            : "Create User"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

            {/* Custom Delete Confirmation */}
            {deleteUserTarget && (
                <div className="user-modal-overlay">
                    <div className="delete-confirm-modal">

                        <div className="delete-confirm-icon">
                            !
                        </div>

                        <h2>Delete User?</h2>

                        <p>
                            Are you sure you want to delete{" "}
                            <strong>{deleteUserTarget.name}</strong>?
                        </p>

                        <p className="delete-warning">
                            This action cannot be undone.
                        </p>

                        <div className="user-modal-actions">
                            <button
                                type="button"
                                className="cancel-user-button"
                                onClick={() => setDeleteUserTarget(null)}
                                disabled={deleting}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="confirm-delete-button"
                                onClick={handleConfirmDelete}
                                disabled={deleting}
                            >
                                {deleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default ManageUsers;
