import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { getOrderById } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import { getProductImage } from '../utils/productImage.js'
import '../styles/Shop.css'

function OrderConfirmation() {
    const { id } = useParams()
    const { user, loading } = useAuth()
    const navigate = useNavigate()
    const [orderResult, setOrderResult] = useState({ id: null, order: null, loading: true })

    useEffect(() => {
        if (loading) return
        if (!user) {
            navigate('/login', { replace: true })
            return
        }

        let isMounted = true
        getOrderById(id)
            .then(({ data, error }) => {
                if (!isMounted) return
                setOrderResult({ id, order: error ? null : data, loading: false })
            })
            .catch(() => {
                if (isMounted) {
                    setOrderResult({ id, order: null, loading: false })
                }
            })
        return () => { isMounted = false }
    }, [id, loading, user, navigate])

    if (loading || !user || orderResult.loading || orderResult.id !== id) {
        return <main className="shop-page"><p className="shop-notice">Loading your order…</p></main>
    }
    const order = orderResult.order
    if (!order) {
        return (
            <main className="shop-page order-not-found">
                <p className="shop-eyebrow">ORDER LOOKUP</p>
                <h1>Order not found</h1>
                <p>This order may not exist or may belong to another account.</p>
                <Link className="shop-button link-button" to="/gallery">Keep shopping</Link>
            </main>
        )
    }

    return (
        <main className="shop-page confirmation-page">
            <p className="confirmation-mark" aria-hidden="true">✿</p>
            <p className="shop-eyebrow">ORDER RECEIVED</p>
            <h1>Thank you, {order.customer_name}!</h1>
            <p className="confirmation-number">Your order number is <strong>#{order.id}</strong></p>
            <section className="confirmation-card">
                <h2>Order details</h2>
                {(order.order_items ?? []).map((item) => (
                    <div className="checkout-item" key={item.id}>
                        <img src={getProductImage(item.products?.image_url)} alt="" />
                        <div><strong>{item.products?.name || 'Floral arrangement'}</strong><span>Qty {item.quantity} · {formatPrice(item.unit_price)} each</span></div>
                        <strong>{formatPrice(Number(item.unit_price) * Number(item.quantity))}</strong>
                    </div>
                ))}
                <div className="checkout-total"><span>Order total</span><strong>{formatPrice(order.total)}</strong></div>
                <div className="delivery-address"><strong>Delivering to</strong><p>{order.customer_name}<br />{order.address}<br />{order.email}<br />{order.phone}</p></div>
            </section>
            <Link className="shop-button link-button" to="/gallery">Keep shopping</Link>
        </main>
    )
}

export default OrderConfirmation