import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/products/example">Product Details</Link>
        {' | '}
        <Link to="/cart">Cart</Link>
        {' | '}
        <Link to="/checkout">Checkout</Link>
        {' | '}
        <Link to="/order-confirmation">Order Confirmation</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout
