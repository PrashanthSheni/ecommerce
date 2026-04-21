import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { totalItems } = useCart()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="PrashCart Logo" className="logo-img" />
          PrashCart
        </Link>

        {/* Nav Links */}
        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
          >
            Cart
          </NavLink>
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/* Cart */}
          <Link to="/cart" className="cart-btn" id="cart-nav-btn">
            🛒 Cart
            {totalItems > 0 && (
              <span className="cart-count" key={totalItems}>
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}
