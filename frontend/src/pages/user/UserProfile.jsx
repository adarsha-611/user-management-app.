
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../../features/auth/authSlice";
import api from "../../services/api";
import "../../styles/profile.css";

function UserProfile() {
    const dispatch = useDispatch();

    const [profile, setProfile] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Fetch logged-in user's profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/user/profile");

                const user = response.data.user || response.data;

                setProfile(user);
                setFormData({
                    name: user.name || "",
                    email: user.email || ""
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Enable edit mode
    const handleEdit = () => {
        setFormData({
            name: profile.name || "",
            email: profile.email || ""
        });

        setMessage("");
        setError("");
        setIsEditing(true);
    };

    // Cancel editing
    const handleCancel = () => {
        setFormData({
            name: profile.name || "",
            email: profile.email || ""
        });

        setIsEditing(false);
        setError("");
    };

    // Save profile changes
    const handleSave = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (formData.name.trim().length < 2) {
            setError("Name must contain at least 2 characters.");
            return;
        }

        if (!formData.email.trim()) {
            setError("Email is required.");
            return;
        }

        try {
            setSaving(true);

            const response = await api.put("/user/profile", {
                name: formData.name.trim(),
                email: formData.email.trim()
            });

            const updatedUser = response.data.user || response.data;

            setProfile(updatedUser);
            setFormData({
                name: updatedUser.name,
                email: updatedUser.email
            });

            dispatch(setUser(updatedUser));

            // Keep the updated user in localStorage
            localStorage.setItem("user", JSON.stringify(updatedUser));

            setIsEditing(false);
            setMessage("Profile updated successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="profile-loading">
                Loading your profile...
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="profile-error">
                {error || "Profile not found."}
            </div>
        );
    }

    return (
        <div className="profile-page">

            <div className="profile-heading">
                <div>
                    <h1>My Profile</h1>
                    <p>Manage your personal account information.</p>
                </div>

                {!isEditing && (
                    <button
                        className="profile-edit-btn"
                        onClick={handleEdit}
                    >
                        Edit Profile
                    </button>
                )}
            </div>

            {message && (
                <div className="profile-success">
                    {message}
                </div>
            )}

            {error && (
                <div className="profile-error">
                    {error}
                </div>
            )}

            <div className="profile-card">

                <div className="profile-card-header">
                    <div className="profile-avatar">
                        {profile.profileImage ? (
                            <img
                                src={profile.profileImage}
                                alt="Profile"
                            />
                        ) : (
                            <span>
                                {profile.name?.charAt(0).toUpperCase()}
                            </span>
                        )}
                    </div>

                    <div>
                        <h2>{profile.name}</h2>
                        <p>{profile.email}</p>
                        <span className="profile-role">
                            {profile.role}
                        </span>
                    </div>
                </div>

                <div className="profile-divider"></div>

                <form onSubmit={handleSave}>
                    <h3>Personal Information</h3>

                    <div className="profile-form-grid">

                        <div className="profile-field">
                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="profile-field">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="profile-field">
                            <label>Account Role</label>

                            <input
                                type="text"
                                value={profile.role}
                                disabled
                            />
                        </div>

                        <div className="profile-field">
                            <label>Account Status</label>

                            <input
                                type="text"
                                value="Active"
                                disabled
                            />
                        </div>

                    </div>

                    {isEditing && (
                        <div className="profile-actions">
                            <button
                                type="button"
                                className="profile-cancel-btn"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="profile-save-btn"
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    )}
                </form>

            </div>
        </div>
    );
}

export default UserProfile;
