import "./Navbar.css";
import logoImage from "../../assets/logo.png";
import { handlePageSelect } from "../../func/functii.js";

export default function Navbar({ currentPage, setCurrentPage, isLoggedIn }) {
    return (
        <div className="hover-header-zone">
            <header className="site-header">
                <img src={logoImage} alt="Logo" className="brand-logo-img" />
                <a
                    href="#Home"
                    className="brand-logo"
                    onClick={(e) => handlePageSelect(e, "Home", setCurrentPage)}
                >
                </a>

                <nav className="nav-actions">
                    <a
                        href="#Home"
                        className={`nav-item ${currentPage === "Home" ? "active" : ""}`}
                        onClick={(e) => handlePageSelect(e, "Home", setCurrentPage)}
                    >
                        Home
                    </a>
                    <a
                        href="#SignUp"
                        className={`nav-item nav-register ${currentPage === "SignUp" ? "active" : ""}`}
                        onClick={(e) => handlePageSelect(e, "SignUp", setCurrentPage)}
                    >
                        Register
                    </a>
                    {isLoggedIn ? (
                        <a
                            href="#Profile"
                            className={`nav-item ${currentPage === "Profile" ? "active" : ""}`}
                            onClick={(e) => handlePageSelect(e, "Profile", setCurrentPage)}
                        >
                            Profile
                        </a>
                    ) : (
                        <a
                            href="#Login"
                            className={`nav-item ${currentPage === "Login" ? "active" : ""}`}
                            onClick={(e) => handlePageSelect(e, "Login", setCurrentPage)}
                        >
                            Login
                        </a>
                    )}
                </nav>
            </header>
        </div>
    );
}
