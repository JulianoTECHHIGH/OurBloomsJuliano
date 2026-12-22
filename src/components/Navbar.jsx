import { useState } from 'react'
import { NavLink } from 'react-router'
import { useScreenSize } from '../hooks/useScreenSize'
import hamburger from '../assets/hamburger.png'
import close from '../assets/close.png'
import profile from '../assets/profile.png'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import '../styles/Navbar.css'

function Navbar() {
    const screenWidth = useScreenSize()
    const { user } = useAuth()
    const { cartCount } = useCart()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const isMobile = screenWidth < 768
    const accountPhoto = user?.user_metadata?.avatar_url || user?.user_metadata?.picture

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
                    {user && <li><NavLink to="/orders" onClick={closeMenu}>Orders</NavLink></li>}
                    <li><NavLink to="/cart" onClick={closeMenu}>Cart ({cartCount})</NavLink></li>
                    {!user && <li><NavLink to="/login" onClick={closeMenu}>Log in</NavLink></li>}
                    <li>
                        <NavLink className="profile-link" to={user ? '/account' : '/signup'} aria-label={user ? 'Your account' : 'Sign up'} onClick={closeMenu}>
                            <img className="profileLogo" src={accountPhoto || profile} alt="" />
                            <span>{user ? 'Account' : 'Sign up'}</span>
                        </NavLink>
                    </li>
                </ul>
            )}
        </nav>
    )
}

export default Navbar