import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function CartPage() {
  const { items, totalItems, totalPrice, dispatch } = useCart()
  const { addToast } = useToast()

  const handleRemove = (item) => {
    dispatch({ type: 'REMOVE_ITEM', payload: item.id })
    addToast(`"${item.title.slice(0, 30)}…" removed from cart.`, 'error')
  }

  const handleIncrease = (id) => dispatch({ type: 'INCREASE_QTY', payload: id })
  const handleDecrease = (id) => dispatch({ type: 'DECREASE_QTY', payload: id })

  const handleCheckout = () => {
    dispatch({ type: 'CLEAR_CART' })
    alert('🎉 Order placed successfully! Thank you for shopping with PrashCart.')
  }

  const shipping = totalPrice >= 99 ? 0 : 9.99
  const tax = totalPrice * 0.08
  const grandTotal = totalPrice + shipping + tax

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon">🛒</div>
            <h2 className="page-title" style={{ marginBottom: 0 }}>Your cart is empty</h2>
            <p>Looks like you haven&apos;t added anything to your cart yet. Start shopping to fill it up!</p>
            <Link to="/" className="empty-action-btn" id="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Your Cart</h1>
          <p className="page-subtitle">
            {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-list">
            {items.map((item) => (
              <div key={item.id} className="cart-item" id={`cart-item-${item.id}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-img"
                />

                <div className="cart-item-details">
                  <Link to={`/product/${item.id}`} className="cart-item-title">
                    {item.title}
                  </Link>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      background: 'var(--accent-light)',
                      color: 'var(--accent)',
                      padding: '2px 10px',
                      borderRadius: 'var(--radius-full)',
                      display: 'inline-block',
                      width: 'fit-content',
                      fontWeight: 600,
                    }}
                  >
                    {item.category}
                  </span>
                  <div className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    ${item.price.toFixed(2)} × {item.quantity}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="cart-item-actions">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrease(item.id)}
                    aria-label="Decrease quantity"
                    id={`decrease-qty-${item.id}`}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrease(item.id)}
                    aria-label="Increase quantity"
                    id={`increase-qty-${item.id}`}
                  >
                    +
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                    aria-label={`Remove ${item.title} from cart`}
                    id={`remove-item-${item.id}`}
                    title="Remove item"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="cart-summary" aria-label="Order summary">
            <h2>Order Summary</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? 'var(--success)' : 'inherit' }}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  background: 'var(--bg-primary)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                }}
              >
                🚚 Add <strong>${(99 - totalPrice).toFixed(2)}</strong> more to get free shipping!
              </p>
            )}

            <div className="summary-row total">
              <span>Total</span>
              <span className="total-price">${grandTotal.toFixed(2)}</span>
            </div>

            <button
              id="checkout-btn"
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Place Order →
            </button>

            <Link
              to="/"
              id="continue-shopping-link"
              style={{
                textAlign: 'center',
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                display: 'block',
                transition: 'color var(--transition)',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            >
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}
