import { Link } from 'react-router'
import { formatPrice } from '../utils/formatPrice.js'
import { getProductImage } from '../utils/productImage.js'

function AllOrders({ orders }) {
  if (orders.length === 0) {
    return (
      <section className="empty-cart orders-empty">
        <h2>No orders yet</h2>
        <p>Your orders will appear here after you check out.</p>
        <Link className="shop-button link-button" to="/gallery">Browse the flowers</Link>
      </section>
    )
  }

  return (
    <section className="orders-list" aria-label="Your orders">
      {orders.map((order) => (
        <article className="order-history-card" key={order.id}>
          <header className="order-history-header">
            <div>
              <p className="shop-eyebrow">ORDER #{order.id}</p>
              <p className="order-history-date">
                {new Date(order.created_at).toLocaleDateString(undefined, {
                  year: 'numeric', month: 'long', day: 'numeric',
                })}
              </p>
            </div>
            <span className="order-status">{order.status || 'pending'}</span>
          </header>

          <div className="order-history-items">
            {(order.order_items ?? []).map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={getProductImage(item.products?.image_url)} alt="" />
                <div>
                  <strong>{item.products?.name || 'Floral arrangement'}</strong>
                  <span>Qty {item.quantity} · {formatPrice(item.unit_price)} each</span>
                </div>
                <strong>{formatPrice(Number(item.unit_price) * Number(item.quantity))}</strong>
              </div>
            ))}
          </div>

          <footer className="order-history-footer">
            <p>Total <strong>{formatPrice(order.total)}</strong></p>
            <Link className="text-link" to={`/order-confirmation/${order.id}`}>View order details</Link>
          </footer>
        </article>
      ))}
    </section>
  );
}

export default AllOrders

