import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'our-blooms-cart'

function readSavedCart() {
    try {
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY)
        const items = savedCart ? JSON.parse(savedCart) : []
        return Array.isArray(items) ? items : []
    } catch {
        return []
    }
}

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(readSavedCart)

    useEffect(() => {
        try {
            window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
        } catch {
            // The cart remains usable for this session when browser storage is unavailable.
        }
    }, [cartItems])

    function addToCart(product) {
        const stock = Number(product.stock)
        if (!Number.isFinite(stock) || stock < 1) return

        setCartItems((currentItems) => {
            const existing = currentItems.find((item) => item.id === product.id)
            if (existing) {
                if (existing.quantity >= stock) return currentItems
                return currentItems.map((item) => item.id === product.id
                    ? { ...item, ...product, price: Number(product.price), quantity: item.quantity + 1 }
                    : item)
            }
            return [...currentItems, { ...product, price: Number(product.price), quantity: 1 }]
        })
    }

    function removeFromCart(id) {
        setCartItems((currentItems) => currentItems.filter((item) => item.id !== id))
    }

    function updateQuantity(id, quantity) {
        const nextQuantity = Math.floor(Number(quantity))
        if (nextQuantity < 1) {
            removeFromCart(id)
            return
        }
        setCartItems((currentItems) => currentItems.map((item) => item.id === id
            ? { ...item, quantity: Math.min(nextQuantity, Number(item.stock) || nextQuantity) }
            : item))
    }

    function clearCart() {
        setCartItems([])
    }

    const cartCount = useMemo(
        () => cartItems.reduce((count, item) => count + Number(item.quantity), 0),
        [cartItems],
    )
    const cartTotal = useMemo(
        () => Number(cartItems.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0).toFixed(2)),
        [cartItems],
    )

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
            {children}
        </CartContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be used within a CartProvider.')
    return context
}