import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import '../App.css'
import '../styles/MainSignup.css'
import i1 from '../assets/googleLogo.png'
import i2 from '../assets/background.png'
import { supabase } from '../supabaseClient.js'

function MainSignup() {
    const [username, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [agreed, setAgreed] = useState(false)
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    async function handleGoogleSignIn() {
        if (!supabase) {
            setMessage('Sign up is unavailable because the Supabase connection is not configured.')
            return
        }

        setMessage('')
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: { redirectTo: window.location.origin },
            })

            if (error) setMessage(error.message)
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'Could not connect with Google. Please try again.')
        }
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')

        if (!supabase) {
            setMessage('Sign up is unavailable because the Supabase connection is not configured.')
            return
        }

        if (username.trim().length < 2) {
            setMessage('Please enter a username with at least 2 characters.')
            return
        }

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.')
            return
        }

        if (!agreed) {
            setMessage('Please accept the terms and conditions.')
            return
        }

        setIsSubmitting(true)
        try {
            const normalizedEmail = email.trim().toLowerCase()
            const appUrl = import.meta.env.VITE_APP_URL?.replace(/\/$/, '')
                || 'http://10.40.150.131:5173'
            const { data, error } = await supabase.auth.signUp({
                email: normalizedEmail,
                password,
                options: {
                    data: { username: username.trim() },
                    emailRedirectTo: `${appUrl}/email-confirmed`,
                },
            })

            if (error) {
                setMessage(error.message)
                return
            }

            if (!data.user) {
                setMessage('Supabase did not return a new user. Check the configured Supabase project and Auth logs.')
                return
            }

            if (data.session) {
                setMessage('Account created and signed in.')
                navigate('/')
                return
            }

            setMessage('Check your email and confirm your address to finish creating your account.')
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'Could not create your account. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className="signup-form" onSubmit={handleSubmit}>
            <div className="Background">
                <img className="background-image" src={i2} alt="background" />
            </div>
            <div className="Signup-container">
                <div className="heading1">SIGN UP</div>
                <div className="Sign-in-with-button">
                    <button className="Sign-in-with-google" type="button" onClick={handleGoogleSignIn}>
                        Sign Up with Google
                    </button>
                    <div className="google">
                        <img className="google-logo" src={i1} alt="Google" />
                    </div>
                </div>
                <div className="heading1">OR</div>
                <div className="Form">
                    <div className="inputs">
                        <input className="username" type="text" value={username}
                            onChange={(event) => setUserName(event.target.value)}
                            placeholder="USERNAME" required />
                        <input className="email" type="email" value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="EMAIL" required />
                        <input className="password" type="password" value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="PASSWORD" minLength={6} required />
                        <input className="password" type="password" value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            placeholder="CONFIRM PASSWORD" minLength={6} required />
                    </div>
                    <label>
                        <input type="checkbox" checked={agreed}
                            onChange={(event) => setAgreed(event.target.checked)} />{' '}
                        I accept the terms and conditions
                    </label>
                    {message && <p role="status">{message}</p>}
                    <button className="About-us" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
                    </button>
                    <div className="paragraph1">Already have an account? <Link to="/login">Log In</Link></div>
                </div>
            </div>
        </form>
    )
}

export default MainSignup