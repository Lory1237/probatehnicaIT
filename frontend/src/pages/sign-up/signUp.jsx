import "./SignUp.css"
import InputObraznic from "../../components/input/input.jsx"
import InputObraznicParola from "../../components/input-parola/input.jsx"
import nameImage from "../../assets/name-icon.svg"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lokc.png"
import testoasaImage from "../../assets/testoasa.png"
import selfieImage from "../../assets/selfiestick.png"
import personajeImage from "../../assets/personaje.png"
import { useState } from "react"

export default function SignUpPage({ setCurrentPage }) {
    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [rememberMail, setRememberMail] = useState()
    const [rememberPassword, setRememberPassword] = useState()
    const [errorMsg, setErrorMsg] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("");

    const server = 'http://localhost:6969'
    async function handlesignUp(nume, telefon, mail, parola) {
        setErrorMsg("")

        const requestBody = {
            name: nume,
            telefon: telefon,
            mail: mail,
            parola: parola
        }
        if (parola !== confirmPassword) {
            setErrorMsg("Parolele nu se potrivesc!");
            return;
        }
        try {
            const croiImiDaTigari = await fetch(server + '/user-post', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(requestBody)
            })

            const data = await croiImiDaTigari.json()
            console.log(croiImiDaTigari, data)

            if (!croiImiDaTigari.ok) {
                setErrorMsg(data.message || "Nu s-a putut crea contul")
                return
            }

            setCurrentPage?.("Home")
        } catch (err) {
            setErrorMsg("Nu m-am putut conecta la server")
        }
    }
    return (
        <div className="signup-page">
            <img src={testoasaImage} alt="testoasa" className="bg-decor bg-testoasa" />
            <img src={selfieImage} alt="selfiestick" className="bg-decor bg-selfie" />
            <img src={personajeImage} alt="" className="bg-decor bg-personaje" />


            <div className="signup-container">
                <div className="title-wrapper">
                    <p>Pregatit sa devii influencer IT?</p>
                </div>
                <div className="inputs-wrapper">
                    <InputObraznic text={'Full name'} image={nameImage} setThing={setRememberName} />
                    <InputObraznic text={'Telephone'} image={phoneImage} setThing={setRememberPhon} />
                    <InputObraznic text={'E-Mail'} image={mailImage} setThing={setRememberMail} />
                    <InputObraznicParola type="password" text={'Password'} image={lockImage} setThing={setRememberPassword} />
                    <InputObraznicParola text={'Confirm password'} image={lockImage} setThing={setConfirmPassword} />
                </div>

                <div className="button-wrapper">
                    {errorMsg && <p className="error-message">{errorMsg}</p>}
                    <button
                        onClick={() => {
                            handlesignUp(remembername, rememberPhon, rememberMail, rememberPassword)
                            console.log(remembername, ">>>>", rememberPhon, ">>>>", rememberMail, ">>>>", rememberPassword)
                        }}
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </div>
    )
}
