import { useState } from 'react';
import '../App.css'
import '../styles/MainSignup.css'
import i2 from '../assets/background.png'

function MainForgotPassword() {
    const [email, setEmail] = useState('')
    return (
        <form className="signup-form">
        <div className= "Background">
            <img className="background-image" src={i2} alt="background" />
        </div>
        <div className="Signup-container">
            <div className="heading1">FORGOT PASSWORD</div>
            <div className="Form">
                <div className="inputs">
                    <input className="email" type="email" value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="EMAIL" />
                </div>
                <button className="About-us" type="submit">SUBMIT</button>
            </div>
        </div>
    </form>
    )
}

export default MainForgotPassword