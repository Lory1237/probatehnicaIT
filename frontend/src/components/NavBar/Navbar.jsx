import './Navbar.css';
import logoImage from "../../assets/logo.png"
export default function Navbar({ currentPage, setCurrentPage }) {
    function handleSelect(e, page) {
        e.preventDefault();
        setCurrentPage(page);
    }

    return (
        <div className="hover-header-zone">
            <header className="site-header">
                <img src={logoImage} alt="Logo" className="brand-logo-img" />
                <a
                    href="#home"
                    className="brand-logo"
                    onClick={(e) => handleSelect(e, 'home')}
                >

                </a>

                <nav className="nav-actions">
                    <a
                        href="#Home"
                        className={`nav-item ${currentPage === 'Home' ? 'active' : ''}`}
                        onClick={(e) => handleSelect(e, 'Home')}
                    >
                        Home
                    </a>
                    <a
                        href="#SignUp"
                        className={`nav-item nav-register ${currentPage === 'SignUp' ? 'active' : ''}`}
                        onClick={(e) => handleSelect(e, 'SignUp')}
                    >
                        Register
                    </a>
                    <a
                        href="#Login"
                        className={`nav-item  ${currentPage === 'Login' ? 'active' : ''}`}
                        onClick={(e) => handleSelect(e, 'Login')}
                    >
                        Login
                    </a>
                </nav>
            </header>
        </div>
    );
}
