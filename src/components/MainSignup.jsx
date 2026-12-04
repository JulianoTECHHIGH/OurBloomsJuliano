import { useState } from 'react';
import '../App.css'
import '../styles/MainSignup.css'
import i1 from '../assets/googleLogo.png'
import i2 from '../assets/background.png'
import {Link} from 'react-router'

function MainSignup(){
    const [username, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return(
    <form className="signup-form">
        <div className= "Background">
            <img className="background-image" src={i2} alt="background" />
        </div>
        <div className="Signup-container">
            <div className="heading1">SIGN UP</div>
            <div className="Sign-in-with-button">
                <button className="Sign-in-with-google" type="button">Sign in with google</button>
                <div className="google">
                    <img className="google-logo" src={i1} alt="google"></img>
                </div>
            </div>
            <div className="heading1">OR</div>
            <div className="Form">
                <div className="inputs">
                    <input className="username" type="text" value={username}
                        onChange={(event) => setUserName(event.target.value)}
                        placeholder="USERNAME" />
                    <input className="email" type="email" value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="EMAIL" />
                    <input className="password" type="password" value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="PASSWORD" />
                </div>
                <button className="About-us" type="submit">SUBMIT</button>
                <div className="paragraph1">Already have an account? <Link to="/login">Log in</Link></div>
            </div>
        </div>
    </form>
    )
}
export default MainSignup