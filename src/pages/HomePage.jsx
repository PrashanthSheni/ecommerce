import { useEffect, useMemo, useState } from 'react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import SkeletonCard from '../components/SkeletonCard'
import Pagination from '../components/Pagination'

const PRODUCTS_PER_PAGE = 6

export default function HomePage() {
  // --- Filter state ---
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)

  // Simulate initial load with skeleton
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])

  // Reset to page 1 whenever any filter/sort changes
  useEffect(() => {
    setCurrentPage(1)
  }, [search, category, minPrice, maxPrice, sortBy])

  // --- Combined filter + sort logic ---
  const filteredSorted = useMemo(() => {
    let result = products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || p.category === category
      const min = minPrice === '' ? 0 : parseFloat(minPrice)
      const max = maxPrice === '' ? Infinity : parseFloat(maxPrice)
      const matchesPrice = p.price >= min && p.price <= max
      return matchesSearch && matchesCategory && matchesPrice
    })

    // Sort AFTER filtering
    if (sortBy === 'price-asc') {
      result = result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result = result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result = result.sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [search, category, minPrice, maxPrice, sortBy])

  // --- Pagination: slice AFTER filter + sort ---
  const totalPages = Math.ceil(filteredSorted.length / PRODUCTS_PER_PAGE)
  const paginatedProducts = filteredSorted.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  )

  const handleReset = () => {
    setSearch('')
    setCategory('All')
    setMinPrice('')
    setMaxPrice('')
    setSortBy('default')
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-content">
            <div className="hero-badge">New Arrivals • Free Shipping over $99</div>
            <h1 className="hero-title">
              Discover Premium<br />Products at PrashCart
            </h1>
            <p className="hero-subtitle">
              Curated selection of top-rated electronics, fashion, home essentials and more -
              all at unbeatable prices with guaranteed quality.
            </p>
            <a href="#products" className="hero-cta">
              Shop Now →
            </a>
          </div>
          <div className="hero-image-container">
            <img src="/image.png" alt="Featured" className="hero-right-img" />
          </div>
        </div>

        {/* Filter Bar */}
        <section aria-label="Filters and sorting" id="products">
          <div className="filter-bar">
            {/* Search */}
            <div className="filter-group" style={{ flex: 2, minWidth: '220px' }}>
              <label htmlFor="search-input">Search Products</label>
              <input
                id="search-input"
                type="search"
                className="filter-input"
                placeholder="Search by name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
                style={{ width: '100%' }}
              />
            </div>

            {/* Category */}
            <div className="filter-group">
              <label htmlFor="category-select">Category</label>
              <select
                id="category-select"
                className="filter-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <label>Price Range ($)</label>
              <div className="filter-price-row">
                <input
                  id="min-price-input"
                  type="number"
                  className="filter-input"
                  placeholder="Min"
                  value={minPrice}
                  min="0"
                  onChange={(e) => setMinPrice(e.target.value)}
                  aria-label="Minimum price"
                />
                <input
                  id="max-price-input"
                  type="number"
                  className="filter-input"
                  placeholder="Max"
                  value={maxPrice}
                  min="0"
                  onChange={(e) => setMaxPrice(e.target.value)}
                  aria-label="Maximum price"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="filter-group">
              <label htmlFor="sort-select">Sort By</label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* Reset */}
            <button
              id="reset-filters-btn"
              className="filter-reset-btn"
              onClick={handleReset}
            >
              ✕ Reset
            </button>
          </div>
        </section>

        {/* Result Meta */}
        <div className="result-meta">
          <p className="result-count">
            Showing{' '}
            <strong>
              {loading ? '…' : filteredSorted.length}
            </strong>{' '}
            result{filteredSorted.length !== 1 ? 's' : ''}
            {category !== 'All' && ` in "${category}"`}
          </p>
          {totalPages > 1 && (
            <p className="result-count">
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
            </p>
          )}
        </div>

        {/* Pagination (Above Products) */}
        {!loading && paginatedProducts.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}

        {/* Product Grid */}
        {loading ? (
          <div className="product-grid">
            {Array.from({ length: PRODUCTS_PER_PAGE }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : paginatedProducts.length > 0 ? (
          <>
            <div className="product-grid">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {/* Optional: Keep pagination at bottom too, or remove? User said "above the products". 
                I'll move it entirely for now to respect the request. */}
          </>
        ) : (
          /* Empty State */
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No products found</h3>
            <p>
              We couldn&apos;t find any products matching your filters. Try adjusting or
              resetting the filters.
            </p>
            <button id="reset-empty-btn" className="empty-action-btn" onClick={handleReset}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
