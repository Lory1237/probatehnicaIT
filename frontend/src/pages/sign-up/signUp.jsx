import "./SignUp.css"
import InputObraznic from "../../components/input/input.jsx"
import nameImage from "../../assets/name-icon.svg"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lokc.png"
import testoasaImage from "../../assets/testoasa.png"
import selfieImage from "../../assets/selfiestick.png"
import personajeImage from "../../assets/personaje.png"
import { useState } from "react"

export default function SignUpPage() {
    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()
    const [rememberMail, setRememberMail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    const server = 'http://localhost:5173'
    async function handlesignUp(nume, parola) {
        const requestBody = {
            name: nume,
            parola: parola
        }
        const croiImiDaTigari = await fetch(server + '/user-post', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(requestBody)
        })

        console.log(croiImiDaTigari);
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
                    <InputObraznic text={'Password'} image={lockImage} setThing={setRememberPassword} />
                    <InputObraznic text={'Confirm password'} image={lockImage} setThing={setRememberPassword} />
                </div>
                <div className="button-wrapper">
                    <button
                        onClick={() => {
                            handlesignUp(remembername, rememberPhon, rememberMail)
                            console.log(remembername, ">>>>", rememberPhon, ">>>>", rememberMail)
                        }}
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </div>
    )
}
