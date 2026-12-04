import { useState } from 'react';
import '../App.css'
import '../styles/MainLogin.css'
import i1 from '../assets/googleLogo.png'
import i2 from '../assets/background.png'
import {Link} from 'react-router'

function MainLogin(){
    return(
        <div>
            <h1>Login</h1>
            <form>
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}


export default MainLogin