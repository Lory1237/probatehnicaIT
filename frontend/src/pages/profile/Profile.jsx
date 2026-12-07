import "./Profile.css";
import testoasaImage from "../../assets/testoasa.png";
import selfieImage from "../../assets/selfiestick.png";
import personajeImage from "../../assets/personaje.png";
import pfpPlaceholder from "../../assets/pfp.png";
import Palnie from "../../assets/palnie.png";
import { useState } from "react";



export default function ProfilePage({ setCurrentPage }) {
    const [avatarUrl, setAvatarUrl] = useState("");
    const [username] = useState("xXxL0rDm4k3rxXx");
    const [subscribers] = useState("678910123123");
    const [sortOrder, setSortOrder] = useState("newest");

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarUrl(URL.createObjectURL(file));
        }
    };

    return (
        <div className="profile-page">
            <img src={testoasaImage} alt="testoasa" className="bg-decor bg-testoasa" />
            <img src={selfieImage} alt="selfiestick" className="bg-decor bg-selfie" />
            <img src={personajeImage} alt="" className="bg-decor bg-personaje" />

            <div className="profile-container">
                <div className="profile-header">
                    <label className="avatar-circle" title="Schimbă poza de profil">
                        <img
                            src={avatarUrl || pfpPlaceholder}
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
                                onClick={() => { }}
                            >
                                Edit Profile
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
                    >
                        <img src={Palnie} alt="Filters" className="filter-icon" />
                        <span>Filters</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
