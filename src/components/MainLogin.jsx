import { useState } from 'react';
import '../App.css'
import '../styles/MainSignup.css'
import i1 from '../assets/googleLogo.png'
import i2 from '../assets/background.png'
import {Link} from 'react-router'

function MainLogin(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    return(
    <form className="signup-form">
            <div className= "Background">
                <img className="background-image" src={i2} alt="background" />
            </div>
            <div className="Signup-container">
                <div className="heading1">LOG IN</div>
                <div className="Form">
                    <div className="inputs">
                        <input className="email" type="email" value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="EMAIL" />
                        <input className="password" type="password" value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="PASSWORD" />
                    </div>
                </div>
                <div className="linkOrganization">
                        <div className="paragraph1"><Link to="/forgot-password"> Forgot your password? </Link></div>
                        <div className="paragraph1">Don't have an account? <Link to="/signup"> Create One!</Link></div>
                    </div>
                    <button className="About-us" type="submit">LOGIN</button>
            </div>
    </form>
    )
}


export default MainLogin