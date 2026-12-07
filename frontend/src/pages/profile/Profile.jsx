import "./Profile.css";
import testoasaImage from "../../assets/testoasa.png";
import selfieImage from "../../assets/selfiestick.png";
import personajeImage from "../../assets/personaje.png";
import pfpPlaceholder from "../../assets/pfp.png";
import Palnie from "../../assets/palnie.png";
import { useState } from "react";

export default function ProfilePage({ setCurrentPage, currentUser, setCurrentUser, onLogout }) {
    const [avatarUrl, setAvatarUrl] = useState("");
    const [sortOrder, setSortOrder] = useState("newest");

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [newUsername, setNewUsername] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [oldPassword, setOldPassword] = useState("");
    const [editError, setEditError] = useState("");

    const username = currentUser?.name || "Utilizator";
    const subscribers = currentUser?.subscribers ?? 0;

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarUrl(URL.createObjectURL(file));
        }
    };

    const openEditPopup = () => {
        setNewUsername(currentUser?.name || "");
        setNewPassword("");
        setOldPassword("");
        setEditError("");
        setIsEditOpen(true);
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setEditError("");

        if (!currentUser?._id) {
            setEditError("Trebuie sa fii logat ca sa editezi profilul.");
            return;
        }

        try {
            const response = await fetch("http://localhost:6969/edit-profile", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: currentUser._id,
                    name: newUsername,
                    newPassword,
                    oldPassword,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setEditError(data.message || "Nu s-a putut actualiza profilul.");
                return;
            }

            if (data.user) {
                setCurrentUser?.(data.user);
            }

            setIsEditOpen(false);
        } catch (err) {
            setEditError("Nu m-am putut conecta la server.");
        }
    };

    return (
        <div className="profile-page">
            <img src={testoasaImage} alt="testoasa" className="bg-decor bg-testoasa" />
            <img src={selfieImage} alt="selfiestick" className="bg-decor bg-selfie" />
            <img src={personajeImage} alt="" className="bg-decor bg-personaje" />

            <div className="profile-container">
                <div className="profile-header">
                    <label className="avatar-circle" title="Schimba poza de profil">
                        <img
                            src={avatarUrl || currentUser?.avatar || pfpPlaceholder}
                            alt={username}
                            className="avatar-img"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            hidden
                        />
                    </label>

                    <div className="profile-meta">
                        <h1 className="profile-username">{username}</h1>
                        <div className="profile-stats-row">
                            <span className="profile-subscribers">
                                Subscribers : {subscribers}
                            </span>
                            <button
                                type="button"
                                className="dark-btn edit-profile-btn"
                                onClick={openEditPopup}
                            >
                                Edit Profile
                            </button>
                            <button
                                type="button"
                                className="dark-btn logout-profile-btn"
                                onClick={() => onLogout?.()}
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>

                <hr className="profile-divider" />

                <div className="my-vlogs-bar">
                    <button
                        type="button"
                        className="dark-btn dark-btn-bottom"
                        onClick={() => { }}
                    >
                        Create Post
                    </button>

                    <h2 className="my-vlogs-title">My Vlogs</h2>

                    <button
                        type="button"
                        className="dark-btn dark-btn-bottom"
                        onClick={() => setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))}
                    >
                        <img src={Palnie} alt="Filters" className="filter-icon" />
                        <span>Filters</span>
                    </button>
                </div>
            </div>

            {isEditOpen && (
                <div className="edit-popup-backdrop" onClick={() => setIsEditOpen(false)}>
                    <div className="edit-popup-card" onClick={(e) => e.stopPropagation()}>
                        <div className="edit-popup-header">
                            <h3>Edit Profile</h3>
                            <button
                                type="button"
                                className="edit-popup-close"
                                onClick={() => setIsEditOpen(false)}
                            >
                                X
                            </button>
                        </div>

                        <form onSubmit={handleSaveProfile} className="edit-popup-form">
                            <div className="edit-popup-section">
                                <label className="edit-popup-label">Edit username</label>
                                <input
                                    type="text"
                                    className="edit-popup-input"
                                    placeholder="New username"
                                    value={newUsername}
                                    onChange={(e) => setNewUsername(e.target.value)}
                                />
                            </div>

                            <div className="edit-popup-section">
                                <label className="edit-popup-label">Change password</label>
                                <input
                                    type="password"
                                    className="edit-popup-input"
                                    placeholder="New password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                                <input
                                    type="password"
                                    className="edit-popup-input"
                                    placeholder="Old password"
                                    value={oldPassword}
                                    onChange={(e) => setOldPassword(e.target.value)}
                                />
                            </div>

                            {editError && <p className="edit-popup-error">{editError}</p>}

                            <div className="edit-popup-actions">
                                <button type="submit" className="edit-popup-save">
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
