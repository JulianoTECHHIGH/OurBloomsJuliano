import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import AllOrders from '../components/AllOrders.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getOrdersByUserId } from '../services/orders.js'
import '../styles/Shop.css'

function Orders() {
    const { user, loading } = useAuth()
    const navigate = useNavigate()
    const [result, setResult] = useState({ userId: null, orders: [], loading: true, error: '' })

    useEffect(() => {
        if (loading) return
        if (!user) {
            navigate('/login', { replace: true })
            return
        }

        let isMounted = true
        getOrdersByUserId(user.id)
            .then(({ data, error }) => {
                if (!isMounted) return
                setResult({
                    userId: user.id,
                    orders: error ? [] : data ?? [],
                    loading: false,
                    error: error?.message ?? '',
                })
            })
            .catch((error) => {
                if (!isMounted) return
                setResult({
                    userId: user.id,
                    orders: [],
                    loading: false,
                    error: error instanceof Error ? error.message : 'Your orders could not be loaded. Please try again.',
                })
            })

        return () => { isMounted = false }
    }, [loading, user, navigate])

    if (loading || !user || result.loading || result.userId !== user.id) {
        return <main className="shop-page"><p className="shop-notice">Loading your orders…</p></main>
    }

    return (
        <main className="shop-page orders-page">
            <header className="shop-page-heading">
                <p className="shop-eyebrow">YOUR BLOOM HISTORY</p>
                <h1>My orders</h1>
                <p>Every order made with your account, all in one place.</p>
            </header>
            {result.error
                ? <p className="shop-error" role="alert">Could not load your orders: {result.error}</p>
                : <AllOrders orders={result.orders} />}
        </main>
    )
}

export default Orders