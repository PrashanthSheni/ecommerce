import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import ProductCard from '../components/ProductCard'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" style={{ fontSize: '1.2rem' }}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { dispatch, items } = useCart()
  const { addToast } = useToast()
  const [added, setAdded] = useState(false)

  const product = products.find((p) => p.id === parseInt(id, 10))

  if (!product) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-icon">😕</div>
            <h3>Product not found</h3>
            <p>The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link to="/" className="empty-action-btn" style={{ display: 'inline-block', marginTop: '8px' }}>
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const cartItem = items.find((i) => i.id === product.id)

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product })
    addToast(`"${product.title.slice(0, 35)}…" added to cart!`)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  // Related products — same category, exclude current, max 4
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="back-btn" id="back-btn">
          ← Back
        </button>

        {/* Detail Layout */}
        <div className="product-detail">
          {/* Left: Image */}
          <div className="product-detail-image">
            <img src={product.image} alt={product.title} />
          </div>

          {/* Right: Info */}
          <div className="product-detail-info">
            <span className="detail-category-badge">{product.category}</span>

            <h1 className="detail-title">{product.title}</h1>

            <div className="detail-rating">
              <div className="rating-pill">
                ⭐ {product.rating}
              </div>
              <StarRating rating={product.rating} />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                ({Math.floor(product.rating * 247)} reviews)
              </span>
            </div>

            <div className="detail-divider" />

            <div className="detail-price">${product.price.toFixed(2)}</div>

            <p className="detail-description">{product.description}</p>

            <div className="detail-divider" />

            {/* Shipping & Return Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>✓ In Stock</span>
                — Ships in 1–2 business days
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                🚚 Free delivery on orders over $99
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                🔄 30-day hassle-free returns
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="detail-actions">
              <button
                id={`detail-add-to-cart-${product.id}`}
                className="btn-primary"
                onClick={handleAddToCart}
              >
                {added
                  ? '✓ Added to Cart!'
                  : cartItem
                  ? `🛒 Add Again (${cartItem.quantity} in cart)`
                  : '🛒 Add to Cart'}
              </button>
              <Link to="/cart" className="btn-secondary" id="go-to-cart-btn">
                🛍 View Cart
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section style={{ paddingBottom: '56px' }}>
            <h2 className="section-title">More in {product.category}</h2>
            <div
              className="product-grid"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}
            >
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
