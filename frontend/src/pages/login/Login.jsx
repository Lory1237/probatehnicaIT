import "./Login.css";
import InputObraznic from "../../components/input/input.jsx";
import mailImage from "../../assets/mail.png";
import lockImage from "../../assets/lokc.png";
import testoasaImage from "../../assets/testoasa.png";
import selfieImage from "../../assets/selfiestick.png";
import personajeImage from "../../assets/personaje.png";
import { useState } from "react";
import { handlePageSelect } from "../../func/functii.js";

export default function LoginPage({ setCurrentPage, onLoginSuccess }) {
    const [rememberMail, setRememberMail] = useState("");
    const [rememberPassword, setRememberPassword] = useState("");

    const server = "http://localhost:5173";

    return (
        <div className="login-page">
            <img src={testoasaImage} alt="testoasa" className="bg-decor bg-testoasa" />
            <img src={selfieImage} alt="selfiestick" className="bg-decor bg-selfie" />
            <img src={personajeImage} alt="" className="bg-decor bg-personaje" />

            <div className="login-container">
                <div className="title-wrapper">
                    <p>Bine ai revenit, influencer IT!</p>
                </div>

                <div className="login-inputs-wrapper">
                    <InputObraznic
                        text="E-Mail"
                        image={mailImage}
                        setThing={setRememberMail}
                    />
                    <InputObraznic
                        text="Password"
                        image={lockImage}
                        setThing={setRememberPassword}
                    />
                </div>

                <div className="login-button-wrapper">
                    <button onClick={() => onLoginSuccess?.()}>
                        Log in
                    </button>
                </div>

                <a
                    href="#ForgotPassword"
                    className="redirect-text"
                    onClick={(e) => handlePageSelect(e, "ForgotPassword", setCurrentPage)}
                >
                    Forgot password
                </a>

                <p className="redirect-text">
                    No account? Press here to{" "}
                    <a
                        href="#SignUp"
                        className="redirect-inline-link"
                        onClick={(e) => handlePageSelect(e, "SignUp", setCurrentPage)}
                    >
                        sign up
                    </a>
                    .
                </p>
            </div>
        </div>
    );
}
