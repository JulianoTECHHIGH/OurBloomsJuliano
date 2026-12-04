import i1 from '../assets/close.png'
import i2 from '../assets/hamburger.png'
import i3 from '../assets/profile.png'
import { NavLink } from "react-router"
import { useState } from 'react'
import '../styles/Navbar.css'

function Navbar (){
    const [isMenuOpen, setIsMenuOpen] = useState (false)
    function toggle(){
        setIsMenuOpen(!isMenuOpen)
    }
    return (
        <nav className = "navbar">
            <p className="display1"> Jannet</p>
            <div className = "nav_items">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/Signup"> <img className="profileLogo" src = {i3} alt = "profileLogo"/> </NavLink>
            <button className="mobile-item" onClick = {toggle}>
                {isMenuOpen ? <img src = {i2} alt = "Menu Options" /> : <img src = {i1} alt = "Close" /> }
            </button>
            
            </div>
        </nav>
    )
}

export default Navbar