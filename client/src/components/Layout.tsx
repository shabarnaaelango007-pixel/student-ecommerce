import { Link, Outlet } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import './Layout.css'

function Layout() {
  const { itemCount } = useCart()

  return (
    <div className="store-shell">
      <header className="store-header">
        <Link className="store-logo" to="/">Student Store</Link>
        <nav className="store-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/cart" className="store-cart">
            <span aria-hidden="true">Cart</span>
            <span className="store-cart__badge" aria-label={`${itemCount} items`}>
              {itemCount}
            </span>
          </Link>
          <Link to="/checkout">Checkout</Link>
        </nav>
      </header>
      <main className="store-main">
        <Outlet />
      </main>
      <footer className="store-footer">
        <strong>Student Store</strong>
        <span>Learning project - mock payments only</span>
      </footer>
    </div>
  )
}

export default Layout
