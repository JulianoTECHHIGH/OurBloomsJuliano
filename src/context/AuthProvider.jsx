import { useEffect, useState } from 'react'
import { supabase } from '../database/supabase.js'
import { AuthContext } from './AuthContext.jsx'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let isMounted = true
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
            setLoading(false)
        })

        supabase.auth.getSession()
            .then(({ data, error: sessionError }) => {
                if (!isMounted) return
                if (sessionError) setError(`Could not load your account: ${sessionError.message}`)
                setUser(data.session?.user ?? null)
                setLoading(false)
            })
            .catch((sessionError) => {
                if (!isMounted) return
                setError(`Could not load your account: ${sessionError instanceof Error ? sessionError.message : 'Please try again.'}`)
                setLoading(false)
            })

        return () => {
            isMounted = false
            subscription.unsubscribe()
        }
    }, [])

    async function logOut() {
        return supabase.auth.signOut()
    }

    return (
        <AuthContext.Provider value={{ user, loading, error, logOut }}>
            {children}
        </AuthContext.Provider>
    )
}