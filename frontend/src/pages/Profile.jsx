
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [passwordSuccess, setPasswordSuccess] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/users/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUser(response.data.user);
                setName(response.data.user.name);
                setEmail(response.data.user.email);

            } catch (err) {
                console.error(err.response?.data || err);
                setError("Unable to load profile details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleEdit = () => {
        setName(user.name);
        setEmail(user.email);
        setEditing(true);
        setError("");
        setSuccess("");
    };

    const handleCancel = () => {
        setName(user.name);
        setEmail(user.email);
        setEditing(false);
        setError("");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const token = localStorage.getItem("token");

            const response = await API.put(
                "/users/profile",
                { name, email },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUser(response.data.user);
            setName(response.data.user.name);
            setEmail(response.data.user.email);

            localStorage.setItem("user", JSON.stringify(response.data.user));

            setEditing(false);
            setSuccess("Profile updated successfully!");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();

        setPasswordError("");
        setPasswordSuccess("");

        if (newPassword !== confirmPassword) {
            setPasswordError("New passwords do not match.");
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError("Password must be at least 6 characters.");
            return;
        }

        try {
            setSaving(true);

            const token = localStorage.getItem("token");

            const response = await API.put(
                "/users/change-password",
                {
                    currentPassword,
                    newPassword,
                    confirmPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPasswordSuccess(response.data.message);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (err) {
            setPasswordError(
                err.response?.data?.message ||
                "Unable to change password."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <h2 className="profile-message">Loading profile...</h2>;
    }

    if (!user) {
        return <h2 className="profile-error">{error || "User details not found."}</h2>;
    }

    return (
        <div className="profile-page">
            <div className="profile-card">

                <div className="profile-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                </div>

                <h1>My Profile</h1>

                <p className="profile-subtitle">
                    Welcome to your Cafe Bliss account
                </p>

                {success && (
                    <p className="profile-success">{success}</p>
                )}

                {error && (
                    <p className="profile-error">{error}</p>
                )}

                {editing ? (
                    <form onSubmit={handleUpdate} className="profile-form">

                        <div className="profile-detail">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="profile-detail">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="profile-detail">
                            <label>Account Role</label>
                            <p>{user.role || "Customer"}</p>
                        </div>

                        <div className="profile-actions">
                            <button type="submit" disabled={saving}>
                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                            <button
                                type="button"
                                className="cancel-profile-btn"
                                onClick={handleCancel}
                                disabled={saving}
                            >
                                Cancel
                            </button>
                        </div>

                    </form>
                ) : (
                    <>
                        <div className="profile-details">

                            <div className="profile-detail">
                                <label>Full Name</label>
                                <p>{user.name}</p>
                            </div>

                            <div className="profile-detail">
                                <label>Email Address</label>
                                <p>{user.email}</p>
                            </div>

                            <div className="profile-detail">
                                <label>Account Role</label>
                                <p>{user.role || "Customer"}</p>
                            </div>

                        </div>

                        <button
                            className="edit-profile-btn"
                            onClick={handleEdit}
                        >
                            Edit Profile
                        </button>
                    </>
                )}

                <hr className="profile-divider" />

                <div className="change-password-section">
                    <h2>Change Password</h2>

                    <p className="profile-subtitle">
                        Keep your Cafe Bliss account secure
                    </p>

                    {passwordSuccess && (
                        <p className="profile-success">
                            {passwordSuccess}
                        </p>
                    )}

                    {passwordError && (
                        <p className="profile-error">
                            {passwordError}
                        </p>
                    )}

                    <form
                        onSubmit={handleChangePassword}
                        className="profile-form"
                    >
                        <div className="profile-detail">
                            <label>Current Password</label>
                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                placeholder="Enter current password"
                                required
                            />
                        </div>

                        <div className="profile-detail">
                            <label>New Password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                minLength="6"
                                required
                            />
                        </div>

                        <div className="profile-detail">
                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm new password"
                                minLength="6"
                                required
                            />
                        </div>

                        <button type="submit" disabled={saving}>
                            {saving ? "Updating..." : "Change Password"}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}

export default Profile;

