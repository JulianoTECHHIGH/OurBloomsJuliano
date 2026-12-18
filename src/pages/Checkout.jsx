
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { createOrder } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import { getProductImage } from '../utils/productImage.js'
import '../styles/Shop.css'

function Checkout() {
    const { user, loading } = useAuth()
    const { cartItems, cartTotal, clearCart } = useCart()
    const navigate = useNavigate()
    const [customer, setCustomer] = useState({ name: '', email: '', phone: '', address: '' })
    const [validationError, setValidationError] = useState('')
    const [submitError, setSubmitError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (loading) return
        if (!user) {
            navigate('/login', { replace: true })
            return
        }
        if (cartItems.length === 0) navigate('/cart', { replace: true })
    }, [loading, user, cartItems.length, navigate])

    function updateCustomer(event) {
        setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }))
        setValidationError('')
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setValidationError('')
        setSubmitError('')

        if (!customer.name.trim()) return setValidationError('Please enter your full name.')
        if (!customer.email.trim() || !customer.email.includes('@')) return setValidationError('Please enter a valid email address containing @.')
        if ((customer.phone.match(/\d/g) || []).length < 10) return setValidationError('Please enter a phone number with at least 10 digits.')
        if (!customer.address.trim()) return setValidationError('Please enter your delivery address.')

        setIsSubmitting(true)
        try {
            const { data, error } = await createOrder({
                name: customer.name.trim(),
                email: customer.email.trim(),
                phone: customer.phone.trim(),
                address: customer.address.trim(),
            }, cartItems)
            if (error || !data?.id) {
                setSubmitError(error?.message || 'We could not place your order. Please try again.')
                return
            }
            clearCart()
            navigate(`/order-confirmation/${data.id}`)
        } catch {
            setSubmitError('We could not place your order. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (loading || !user) {
        return <main className="shop-page"><p className="shop-notice">Checking your account…</p></main>
    }
    if (cartItems.length === 0) {
        return <main className="shop-page"><p className="shop-notice">Returning to your cart…</p></main>
    }

    return (
        <main className="shop-page">
            <header className="shop-page-heading">
                <p className="shop-eyebrow">A FEW DELIVERY DETAILS</p>
                <h1>Checkout</h1>
                <p>Your blooms are almost on their way.</p>
            </header>
            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                    <h2>Delivery information</h2>
                    <label className="shop-field">
                        <span>Full name</span>
                        <input name="name" autoComplete="name" value={customer.name || user.user_metadata?.full_name || ''} onChange={updateCustomer} />
                    </label>
                    <label className="shop-field">
                        <span>Email</span>
                        <input name="email" type="email" autoComplete="email" value={customer.email || user.email || ''} onChange={updateCustomer} />
                    </label>
                    <label className="shop-field">
                        <span>Phone</span>
                        <input name="phone" type="tel" autoComplete="tel" value={customer.phone} onChange={updateCustomer} />
                    </label>
                    <label className="shop-field">
                        <span>Delivery address</span>
                        <textarea name="address" autoComplete="street-address" rows="4" value={customer.address} onChange={updateCustomer} />
                    </label>
                    {validationError && <p className="shop-error" role="alert">{validationError}</p>}
                    {submitError && <p className="shop-error" role="alert">{submitError}</p>}
                    <button className="shop-button checkout-submit" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Placing order…' : `Place order · ${formatPrice(cartTotal)}`}
                    </button>
                </form>
                <aside className="checkout-summary">
                    <h2>Your order</h2>
                    {cartItems.map((item) => (
                        <div className="checkout-item" key={item.id}>
                            <img src={getProductImage(item.image_url)} alt="" />
                            <div><strong>{item.name}</strong><span>Qty {item.quantity}</span></div>
                            <strong>{formatPrice(Number(item.price) * Number(item.quantity))}</strong>
                        </div>
                    ))}
                    <div className="checkout-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></div>
                    <Link className="text-link" to="/cart">Edit cart</Link>
                </aside>
            </div>
        </main>
    )
}

export default Checkout