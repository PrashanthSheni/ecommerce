export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <span className="footer-logo">
            <img src="/logo.png" alt="PrashCart Logo" className="footer-logo-img" />
            PrashCart
          </span>
          <p className="footer-tagline">
            Curated premium products delivered to your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/cart">My Cart</a></li>
            <li><a href="#products">Browse Products</a></li>
          </ul>
        </div>

        {/* Reach Out */}
        <div className="footer-col">
          <h4 className="footer-heading">Reach Out</h4>
          <ul className="footer-links">
            <li>
              <a
                href="mailto:prashanthsheni@gmail.com"
                id="footer-email-link"
                aria-label="Email Prashanth Sheni"
              >
                ✉️ Email Me
              </a>
            </li>
            <li>
              <a
                href="https://github.com/prashanthsheni"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-github-link"
                aria-label="GitHub profile"
              >
                🐙 GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/prashanthsheni"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-linkedin-link"
                aria-label="LinkedIn profile"
              >
                💼 LinkedIn
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {year} <span className="footer-author">Prashanth Sheni</span>. All rights reserved.
        </p>
        <p className="footer-feel-free">
          Feel free to reach out - always happy to connect!
        </p>
      </div>
    </footer>
  )
}
