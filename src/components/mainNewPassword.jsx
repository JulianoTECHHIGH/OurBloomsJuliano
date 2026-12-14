import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import '../App.css'
import '../styles/MainSignup.css'
import background from '../assets/background.png'
import { supabase } from '../supabaseClient.js'

function MainNewPassword() {
    const [status, setStatus] = useState(() => {
        const query = new URLSearchParams(window.location.search)
        const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
        const hasRecoveryLink = query.has('code') || query.get('type') === 'recovery'
            || hash.get('type') === 'recovery' || hash.has('access_token')
        const hasError = query.has('error') || hash.has('error')
            || query.has('error_description') || hash.has('error_description')
        return !supabase || hasError || !hasRecoveryLink
            ? 'invalid'
            : 'checking'
    })
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        let active = true
        const query = new URLSearchParams(window.location.search)
        const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
        const hasRecoveryLink = query.has('code')
            || query.get('type') === 'recovery'
            || hash.get('type') === 'recovery'
            || hash.has('access_token')
        const hasError = query.has('error') || hash.has('error')
            || query.has('error_description') || hash.has('error_description')

        if (!supabase || hasError || !hasRecoveryLink) {
            return () => { active = false }
        }

        // Supabase detects the recovery URL and establishes the session on initialization.
        supabase.auth.getSession().then(({ data, error }) => {
            if (!active) return
            if (error || !data.session?.user) {
                setStatus('invalid')
                return
            }

            setStatus('ready')
            window.history.replaceState({}, document.title, window.location.pathname)
        }).catch(() => {
            if (active) setStatus('invalid')
        })

        return () => {
            active = false
        }
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage('')

        if (password !== confirmPassword) {
            setMessage('The passwords do not match.')
            return
        }

        if (!supabase) {
            setMessage('Password updates are unavailable because the Supabase connection is not configured.')
            return
        }

        setIsSubmitting(true)
        try {
            const { error } = await supabase.auth.updateUser({ password })
            if (error) {
                setMessage(error.message)
                return
            }
            setStatus('updated')
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'Could not update your password. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="signup-form">
            <div className="Background" aria-hidden="true">
                <img className="background-image" src={background} alt="" />
            </div>
            <section className="Signup-container">
                <h1 className="heading1">
                    {status === 'checking' && 'VERIFYING RESET LINK'}
                    {status === 'ready' && 'CHOOSE A NEW PASSWORD'}
                    {status === 'updated' && 'PASSWORD UPDATED'}
                    {status === 'invalid' && 'RESET LINK UNAVAILABLE'}
                </h1>
                {status === 'checking' && <p className="paragraph1">Please wait while we verify your reset link.</p>}
                {status === 'invalid' && (
                    <>
                        <p className="paragraph1">This password reset link is invalid or expired. Request a new one to continue.</p>
                        <Link className="About-us" to="/forgot-password">Request another link</Link>
                    </>
                )}
                {status === 'ready' && (
                    <form className="Form" onSubmit={handleSubmit}>
                        <div className="inputs">
                            <input
                                className="password"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="NEW PASSWORD"
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                            <input
                                className="password"
                                type="password"
                                value={confirmPassword}
                                onChange={(event) => setConfirmPassword(event.target.value)}
                                placeholder="CONFIRM NEW PASSWORD"
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                        </div>
                        {message && <p className="paragraph1" role="alert">{message}</p>}
                        <button className="About-us" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'UPDATING...' : 'UPDATE PASSWORD'}
                        </button>
                    </form>
                )}
                {status === 'updated' && (
                    <>
                        <p className="paragraph1">Your password has been changed. You can now continue to your account.</p>
                        <Link className="About-us" to="/">Continue</Link>
                    </>
                )}
                {(status === 'ready' || status === 'updated') && <div className="paragraph1"><Link to="/login">Back to log in</Link></div>}
            </section>
        </div>
    )
}

export default MainNewPassword