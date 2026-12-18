import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../context/CartContext.jsx'
import { getProducts } from '../services/products.js'
import { formatPrice } from '../utils/formatPrice.js'
import { getProductImage } from '../utils/productImage.js'
import '../styles/Shop.css'

function ShopProducts() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [addedProduct, setAddedProduct] = useState('')
    const [retryCount, setRetryCount] = useState(0)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('all')
    const { addToCart, cartItems, cartCount } = useCart()

    useEffect(() => {
        let isMounted = true
        getProducts()
            .then(({ data, error: loadError }) => {
                if (!isMounted) return
                if (loadError) setError(loadError.message || 'Unknown Supabase error.')
                else setProducts(data ?? [])
            })
            .catch((loadError) => {
                if (isMounted) setError(loadError.message || 'Unknown network error.')
            })
            .finally(() => {
                if (isMounted) setLoading(false)
            })

        return () => { isMounted = false }
    }, [retryCount])

    function handleAdd(product) {
        addToCart(product)
        setAddedProduct(product.name)
        window.setTimeout(() => setAddedProduct(''), 1400)
    }

    function handleRetry() {
        setLoading(true)
        setError('')
        setRetryCount((count) => count + 1)
    }

    const categories = [...new Set(products.map((product) => product.category).filter(Boolean))]
    const filteredProducts = products.filter((product) => {
        const searchableText = `${product.name} ${product.description || ''}`.toLowerCase()
        const matchesSearch = searchableText.includes(search.trim().toLowerCase())
        const matchesCategory = category === 'all' || product.category === category
        return matchesSearch && matchesCategory
    })

    return (
        <section className="shop-section" aria-labelledby="shop-title">
            <header className="shop-heading">
                <p className="shop-eyebrow">SEASONAL ARRANGEMENTS</p>
                <div className="shop-heading-row">
                    <div>
                        <h2 id="shop-title">Find your flowers</h2>
                        <p>Thoughtful blooms, gathered and arranged for your everyday moments.</p>
                    </div>
                    <Link className="text-link shop-cart-link" to="/cart">View cart ({cartCount})</Link>
                </div>
            </header>
            {loading && <p className="shop-notice" role="status">Loading products…</p>}
            {error && (
                <div className="shop-error" role="alert">
                    <p>Could not load products. Try again later.</p>
                    {import.meta.env.DEV && <p>Supabase error: {error}</p>}
                    <button className="text-button" type="button" onClick={handleRetry}>
                        Retry
                    </button>
                </div>
            )}
            {!loading && !error && products.length === 0 && (
                <div className="shop-notice">
                    <p>No products are available right now.</p>
                    {import.meta.env.DEV && <p className="shop-setup-hint">Apply the Supabase migrations and confirm that public.products contains products with a public read policy.</p>}
                </div>
            )}
            {!loading && !error && products.length > 0 && (
                <>
                    <div className="shop-tools">
                        <label className="shop-search-label">
                            <span className="visually-hidden">Search products</span>
                            <input className="shop-search" type="search" placeholder="Search flowers…" value={search} onChange={(event) => setSearch(event.target.value)} />
                        </label>
                        <label className="shop-category-label">
                            <span className="visually-hidden">Filter by category</span>
                            <select className="shop-category-select" value={category} onChange={(event) => setCategory(event.target.value)}>
                                <option value="all">All categories</option>
                                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                            </select>
                        </label>
                    </div>
                    <p className="shop-results-count" aria-live="polite">{filteredProducts.length} {filteredProducts.length === 1 ? 'arrangement' : 'arrangements'}</p>
                    {filteredProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredProducts.map((product) => {
                                const cartItem = cartItems.find((item) => item.id === product.id)
                                const atStockLimit = cartItem && Number(cartItem.quantity) >= Number(product.stock)
                                return (
                                    <article className="product-card" key={product.id}>
                                        <div className="product-image-wrap">
                                            <img className="product-image" src={getProductImage(product.image_url)} alt={product.name} />
                                        </div>
                                        <div className="product-card-content">
                                            <div className="product-title-row">
                                                <h3>{product.name}</h3>
                                                {product.category && <span className="product-category">{product.category}</span>}
                                            </div>
                                            {product.description && <p className="product-description">{product.description}</p>}
                                            <p className="product-price">{formatPrice(product.price)}</p>
                                            <p className="product-stock">{Number(product.stock) > 0 ? `${product.stock} available` : 'Currently sold out'}</p>
                                            <button className="shop-button" type="button" onClick={() => handleAdd(product)} disabled={Number(product.stock) < 1 || atStockLimit}>
                                                {Number(product.stock) < 1 ? 'Sold out' : atStockLimit ? 'Maximum in cart' : addedProduct === product.name ? 'Added to cart ✓' : 'Add to cart'}
                                            </button>
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    ) : <p className="shop-notice">No arrangements match your search.</p>}
                </>
            )}
        </section>
    )
}

export default ShopProducts