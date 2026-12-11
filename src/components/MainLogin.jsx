import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import '../App.css'
import '../styles/MainSignup.css'
import i2 from '../assets/background.png'
import { supabase } from '../supabaseClient.js'

function MainLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')

        if (!supabase) {
            setMessage('Log in is unavailable because the Supabase connection is not configured.')
            return
        }

        if (!email.trim()) {
            setMessage('Please enter your email address.')
            return
        }

        if (!password) {
            setMessage('Please enter your password.')
            return
        }

        setIsSubmitting(true)
        try {
            const normalizedEmail = email.trim().toLowerCase()
            const { data, error } = await supabase.auth.signInWithPassword({
                email: normalizedEmail,
                password,
            })

            if (error) {
                setMessage(error.message)
                return
            }

            if (!data.session || !data.user) {
                setMessage('Log in did not return a valid session. Please try again.')
                return
            }

            navigate('/')
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'Could not log in. Please try again.')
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
                <div className="heading1">LOG IN</div>
                <div className="Form">
                    <div className="inputs">
                        <input
                            className="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="EMAIL"
                            autoComplete="email"
                            required
                        />
                        <input
                            className="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="PASSWORD"
                            autoComplete="current-password"
                            required 
                        />
                    </div>
                </div>
                <div className="linkOrganization">
                    <div className="paragraph1"><Link to="/forgot-password">Forgot your password?</Link></div>
                    <div className="paragraph1">Don't have an account? <Link to="/signup">Create One!</Link></div>
                </div>
                {message && <p role="status">{message}</p>}
                <button className="About-us" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'LOGGING IN...' : 'LOGIN'}
                </button>
            </div>
        </form>
    )
}

export default MainLogin