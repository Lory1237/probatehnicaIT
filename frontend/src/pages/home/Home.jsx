import "./Home.css";
import logoMareImage from "../../assets/logomare.png";
import testoasaImage from "../../assets/testoasa.png";
import selfieImage from "../../assets/selfiestick.png";
import personajeImage from "../../assets/personaje.png";
import vlogsImage from "../../assets/VLOGS.png";
export default function HomePage({ setCurrentPage, isLoggedIn }) {
    return (
        <div className="home-page">
            <section className="home-hero">
                <img
                    src={testoasaImage}
                    alt="testoasa"
                    className="home-decor home-testoasa-top"
                />
                <img
                    src={selfieImage}
                    alt="selfiestick"
                    className="home-decor home-selfie-top"
                />
                <img
                    src={personajeImage}
                    alt=""
                    className="home-decor home-personaje-bottom-left"
                />

                <div className="home-brand-center">
                    <img
                        src={logoMareImage}
                        alt="IT Vlogs"
                        className="home-hero-logo"
                    />

                    <img
                        src={vlogsImage}
                        alt="IT Vlogs"
                        className="home-hero-logo"
                    />
                </div>
            </section>

            <section className="home-banner">
                {isLoggedIn ? (
                    <p className="home-banner-text">Ai intrat în cont! Hatz cu vlog</p>
                ) : (
                    <p className="home-banner-text">
                        Bine ai venit la platforma de vloguri a
                        <br />
                        departamentului de IT!
                    </p>
                )}
            </section>

            <section className="home-lower">
                <img
                    src={selfieImage}
                    alt="selfiestick"
                    className="home-decor home-selfie-bottom-left"
                />
                <img
                    src={testoasaImage}
                    alt="testoasa"
                    className="home-decor home-testoasa-bottom"
                />
                <img
                    src={personajeImage}
                    alt=""
                    className="home-decor home-personaje-bottom-right"
                />

                <div className="home-socials" aria-label="Social media">
                    <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                        </svg>
                    </a>

                    <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                        </svg>
                    </a>

                    <a href="#youtube" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2.5" y="5" width="19" height="14" rx="4" />
                            <polygon points="10.5,9 15,12 10.5,15" fill="currentColor" stroke="none" />
                        </svg>
                    </a>

                    <a href="#twitch" aria-label="Twitch" onClick={(e) => e.preventDefault()}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 3h16v11l-4 4h-4l-3 3v-3H4V3z" />
                            <line x1="11" y1="7" x2="11" y2="12" />
                            <line x1="16" y1="7" x2="16" y2="12" />
                        </svg>
                    </a>
                </div>
            </section>
        </div>
    );
}
