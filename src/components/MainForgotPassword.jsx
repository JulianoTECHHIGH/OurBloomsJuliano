import { useState } from 'react'
import { Link } from 'react-router'
import '../App.css'
import '../styles/MainSignup.css'
import i2 from '../assets/background.png'
import { supabase } from '../supabaseClient.js'

function MainForgotPassword() {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')

        if (!supabase) {
            setMessage('Password recovery is unavailable because the Supabase connection is not configured.')
            return
        }

        setIsSubmitting(true)
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
                redirectTo: `${window.location.origin}/new-password`,
            })

            if (error) {
                setMessage(error.message)
                return
            }

            setMessage('If an account exists for that email, a password reset link is on its way.')
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'Could not send the reset link. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className="signup-form forgot-password-form" onSubmit={handleSubmit}>
        <div className= "Background">
            <img className="background-image" src={i2} alt="background" />
        </div>
        <div className="Signup-container">
            <h1 className="heading1">FORGOT PASSWORD</h1>
            <p className="paragraph1">Enter your email and we’ll send you a link to choose a new password.</p>
            <div className="Form">
                <div className="inputs">
                    <input className="email" type="email" value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="EMAIL" autoComplete="email" required />
                </div>
            </div>
            {message && <p className="paragraph1" role="status">{message}</p>}
            <button className="About-us" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'SEND RESET LINK'}
            </button>
            <div className="paragraph1"><Link to="/login">Back to log in</Link></div>
        </div>
    </form>
    )
}

export default MainForgotPassword