import "./Login.css";
import InputObraznic from "../../components/input/input.jsx";
import InputObraznicParola from "../../components/input-parola/input.jsx";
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
    const [errorMsg, setErrorMsg] = useState("");

    const server = "http://localhost:6969";

    const handleLogin = async () => {
        setErrorMsg("");

        try {
            const response = await fetch(`${server}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    mail: rememberMail,
                    parola: rememberPassword,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrorMsg(data.message || "Autentificare eșuată");
                return;
            }

            onLoginSuccess?.(data.user);
        } catch (err) {
            setErrorMsg("Nu m-am putut conecta la server");
        }
    };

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
                    <InputObraznicParola
                        text="Password"
                        image={lockImage}
                        setThing={setRememberPassword}
                    />
                </div>

                {errorMsg && <p className="redirect-text">{errorMsg}</p>}

                <div className="login-button-wrapper">
                    <button onClick={handleLogin}>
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
