import { useState } from 'react'
import { NavLink } from 'react-router'
import { useScreenSize } from '../hooks/useScreenSize'
import hamburger from '../assets/hamburger.png'
import close from '../assets/close.png'
import profile from '../assets/profile.png'
import '../styles/Navbar.css'

function Navbar() {
    const screenWidth = useScreenSize()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const isMobile = screenWidth < 768

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <nav className="navbar">
            <h1 className="navbar-brand">
                <NavLink to="/" onClick={closeMenu}>Jannat</NavLink>
            </h1>

            {isMobile && (
                <button
                    className="menu-toggle"
                    type="button"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <img src={isMenuOpen ? close : hamburger} alt="" />
                </button>
            )}
            {(!isMobile || isMenuOpen) && (
                <ul className="nav-links">
                    <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
                    <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
                    <li><NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink></li>
                    <li>
                        <NavLink className="profile-link" to="/signup" aria-label="Profile" onClick={closeMenu}>
                            <img className="profileLogo" src={profile} alt="Profile" />
                        </NavLink>
                    </li>
                </ul>
            )}
        </nav>
    )
}

export default Navbar