import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" aria-label={`Rating: ${rating} out of 5`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

export default function ProductCard({ product }) {
  const { dispatch } = useCart()
  const { addToast } = useToast()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch({ type: 'ADD_ITEM', payload: product })
    addToast(`"${product.title.slice(0, 30)}..." added to cart!`)
  }

  return (
    <article className="product-card" id={`product-card-${product.id}`}>
      <Link to={`/product/${product.id}`} style={{ display: 'contents' }}>
        <div className="product-image-wrap">
          <img src={product.image} alt={product.title} loading="lazy" />
          <span className="product-category-badge">{product.category}</span>
          <div className="product-overlay-btn">👁 View Details</div>
        </div>

        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>

          <div className="product-rating">
            <StarRating rating={product.rating} />
            <span className="rating-count">({product.rating})</span>
          </div>

          <div className="product-footer">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <button
              id={`add-to-cart-${product.id}`}
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              aria-label={`Add ${product.title} to cart`}
            >
              🛒 Add
            </button>
          </div>
        </div>
      </Link>
    </article>
  )
}
