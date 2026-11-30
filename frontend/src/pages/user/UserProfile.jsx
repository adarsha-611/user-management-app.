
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
    const [uploading, setUploading] = useState(false);

    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Fetch user profile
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

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setError("");
        setMessage("");

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            e.target.value = "";
            return;
        }

        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
    };

    // Upload image to Cloudinary
    const handleImageUpload = async () => {
        if (!selectedImage) {
            setError("Please select an image first.");
            return;
        }

        try {
            setUploading(true);
            setError("");
            setMessage("");

            const imageData = new FormData();

            imageData.append("profileImage", selectedImage);

            const response = await api.post(
                "/user/profile/image",
                imageData
            );

            const updatedProfile = {
                ...profile,
                profileImage: response.data.profileImage
            };

            setProfile(updatedProfile);

            dispatch(setUser(updatedProfile));

            localStorage.setItem(
                "user",
                JSON.stringify(updatedProfile)
            );

            setSelectedImage(null);

            if (previewImage) {
                URL.revokeObjectURL(previewImage);
            }

            setPreviewImage("");

            setMessage("Profile image uploaded successfully!");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Profile image upload failed."
            );
        } finally {
            setUploading(false);
        }
    };

    // Handle form input changes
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

            const updatedProfile = {
                ...profile,
                ...updatedUser
            };

            setProfile(updatedProfile);

            setFormData({
                name: updatedProfile.name,
                email: updatedProfile.email
            });

            dispatch(setUser(updatedProfile));

            localStorage.setItem(
                "user",
                JSON.stringify(updatedProfile)
            );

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

    // Loading state
    if (loading) {
        return (
            <div className="profile-loading">
                Loading your profile...
            </div>
        );
    }

    // Error state
    if (!profile) {
        return (
            <div className="profile-error">
                {error || "Profile not found."}
            </div>
        );
    }

    return (
        <div className="profile-page">

            {/* Page Heading */}
            <div className="profile-heading">
                <div>
                    <h1>My Profile</h1>
                    <p>
                        Manage your personal account information.
                    </p>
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

            {/* Success Message */}
            {message && (
                <div className="profile-success">
                    {message}
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="profile-error">
                    {error}
                </div>
            )}

            <div className="profile-card">

                {/* Profile Image Section */}
                <div className="profile-image-section">

                    <h3>Profile Image</h3>

                    <div className="profile-image-preview">

    {previewImage || profile.profileImage ? (
        <img
            src={previewImage || profile.profileImage}
            alt="Profile"
        />
    ) : (
        <span className="profile-image-initial">
            {profile.email?.charAt(0).toUpperCase() || "U"}
        </span>
    )}

</div>

                    <div className="profile-image-actions">

    <label
        htmlFor="profileImage"
        className="profile-choose-btn"
    >
        Choose Image
    </label>

    <input
        type="file"
        id="profileImage"
        accept="image/*"
        onChange={handleImageChange}
        hidden
    />

    {selectedImage && (
        <button
            type="button"
            className="profile-upload-btn"
            onClick={handleImageUpload}
            disabled={uploading}
        >
            {uploading ? "Uploading..." : "Upload Image"}
        </button>
    )}

</div>

                </div>

                <div className="profile-divider"></div>

                {/* Personal Information */}
                <form onSubmit={handleSave}>

                    <h3>Personal Information</h3>

                    <div className="profile-form-grid">

                        {/* Name */}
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

                        {/* Email */}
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

                        {/* Role */}
                        <div className="profile-field">
                            <label>Account Role</label>

                            <input
                                type="text"
                                value={profile.role}
                                disabled
                            />
                        </div>

                        {/* Status */}
                        <div className="profile-field">
                            <label>Account Status</label>

                            <input
                                type="text"
                                value="Active"
                                disabled
                            />
                        </div>

                    </div>

                    {/* Edit Actions */}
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
                                {saving
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>

                        </div>
                    )}

                </form>

            </div>

        </div>
    );
}

export default UserProfile;
