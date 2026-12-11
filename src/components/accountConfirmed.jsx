import { useEffect, useState } from 'react'
import '../App.css'
import { Link } from 'react-router'
import background from '../assets/background.png'
import '../styles/MainSignup.css'
import { supabase } from '../supabaseClient.js'

function Confirmed() {
    const [status, setStatus] = useState('checking')

    useEffect(() => {
        let active = true

        async function checkConfirmation() {
            const query = new URLSearchParams(window.location.search)
            const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
            const hasError = query.has('error') || hash.has('error')

            if (hasError) {
                if (active) setStatus('failed')
                return
            }

            if (!supabase) {
                if (active) setStatus('failed')
                return
            }

            const code = query.get('code')
            if (code) {
                const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

                if (exchangeError) {
                    if (active) setStatus('failed')
                    return
                }
            }

            const { data, error } = await supabase.auth.getSession()

            if (active) {
                setStatus(!error && data.session?.user ? 'confirmed' : 'pending')
            }
        }

        checkConfirmation()

        if (!supabase) return () => { active = false }

        const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
            if (active) setStatus(session?.user ? 'confirmed' : 'pending')
        })

        return () => {
            active = false
            authListener.subscription.unsubscribe()
        }
    }, [])

    const checking = status === 'checking'
    const confirmed = status === 'confirmed'

    return (
        <div className="signup-form">
            <div className="Background" aria-hidden="true">
                <img className="background-image" src={background} alt="" />
            </div>
            <div className="Signup-container">
                <h1 className="heading1">
                    {checking && 'Confirming your email'}
                    {confirmed && 'Email confirmed'}
                    {status === 'pending' && 'Confirmation is pending'}
                    {status === 'failed' && 'Confirmation link expired'}
                </h1>
                <p className="paragraph1">
                    {checking && 'Please wait while we verify your account.'}
                    {confirmed && 'Your email is confirmed and your account is ready.'}
                    {status === 'pending' && 'The confirmation link did not create a session. Please open a new confirmation email or sign in.'}
                    {status === 'failed' && 'This confirmation link is invalid or expired. Please sign up again to receive a new link.'}
                </p>
                <Link className="About-us" to={confirmed ? '/login' : '/signup'}>
                    {confirmed ? 'Continue to log in' : 'Back to sign up'}
                </Link>
            </div>
        </div>
    )
}

export default Confirmed