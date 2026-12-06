import "./ForgotPassword.css";
import InputObraznic from "../../components/input/input.jsx";
import mailImage from "../../assets/mail.png";
import testoasaImage from "../../assets/testoasa.png";
import selfieImage from "../../assets/selfiestick.png";
import personajeImage from "../../assets/personaje.png";
import { useState } from "react";

export default function ForgotPasswordPage({ setCurrentPage }) {
    const [email, setEmail] = useState("");

    return (
        <div className="forgot-page">
            <img src={testoasaImage} alt="testoasa" className="bg-decor bg-testoasa" />
            <img src={selfieImage} alt="selfiestick" className="bg-decor bg-selfie" />
            <img src={personajeImage} alt="" className="bg-decor bg-personaje" />

            <div className="forgot-container">
                <div className="forgot-title-wrapper">
                    <p>Forgot password</p>
                </div>

                <div className="forgot-inputs-wrapper">
                    <InputObraznic
                        text="E-mail"
                        image={mailImage}
                        setThing={setEmail}
                    />
                </div>

                <div className="forgot-button-wrapper">
                    <button onClick={() => { }}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}
