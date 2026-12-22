import { Link } from 'react-router'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import { getProductImage } from '../utils/productImage.js'
import '../styles/Shop.css'

function Cart() {
    const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart()
    const hasUnavailableItems = cartItems.some((item) => Number(item.stock) < Number(item.quantity))

    return (
        <main className="shop-page">
            <header className="shop-page-heading">
                <p className="shop-eyebrow">YOUR BLOOM BAG</p>
                <h1>Your cart</h1>
            </header>
            {cartItems.length === 0 ? (
                <section className="empty-cart">
                    <p>Your cart is empty.</p>
                    <Link className="shop-button link-button" to="/gallery">Explore arrangements</Link>
                </section>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <article className="cart-row" key={item.id}>
                                <img className="cart-image" src={getProductImage(item.image_url)} alt={item.name} />
                                <div className="cart-item-details">
                                    <h2>{item.name}</h2>
                                    <p className="muted-copy">{formatPrice(item.price)} each</p>
                                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                        <span aria-live="polite">{item.quantity}</span>
                                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= Number(item.stock)}>+</button>
                                    </div>
                                    {Number(item.stock) < Number(item.quantity) && <p className="stock-warning">{Number(item.stock) < 1 ? 'Currently out of stock. Remove this item to continue.' : `Only ${item.stock} available. Adjust the quantity to continue.`}</p>}
                                </div>
                                <div className="cart-row-end">
                                    <strong>{formatPrice(Number(item.price) * Number(item.quantity))}</strong>
                                    <button className="text-button" type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </article>
                        ))}
                    </div>
                    <section className="cart-summary" aria-label="Cart total">
                        <span>Order total</span>
                        <strong>{formatPrice(cartTotal)}</strong>
                    </section>
                    <div className="cart-actions">
                        <Link className="text-link" to="/gallery">Continue shopping</Link>
                        <Link className={`shop-button link-button${hasUnavailableItems ? ' checkout-disabled' : ''}`} to="/checkout" aria-disabled={hasUnavailableItems} onClick={(event) => {
                            if (hasUnavailableItems) event.preventDefault()
                        }}>Continue to checkout</Link>
                    </div>
                </>
            )}
        </main>
    )
}


export default Cart