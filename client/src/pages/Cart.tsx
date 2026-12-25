import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { lineTotal } from '../utils/cart'
import './Cart.css'

function Cart() {
  const {
    items,
    removeFromCart,
    setItemQuantity,
    subtotal,
    total,
  } = useCart()

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <h1>Cart</h1>
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/">Continue shopping</Link>
          <button className="cart-empty__checkout" type="button" disabled>
            Proceed to checkout
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <h1>Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img
                className="cart-item__image"
                src={item.imageUrl}
                alt=""
              />
              <div>
                <h2 className="cart-item__name">{item.name}</h2>
                <p className="cart-item__price">${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-item__actions">
                <div className="cart-quantity" aria-label={`Quantity for ${item.name}`}>
                  <button
                    type="button"
                    onClick={() => setItemQuantity(item.id, item.quantity - 1)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setItemQuantity(item.id, item.quantity + 1)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
                <button
                  className="cart-item__remove"
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
                <span className="cart-item__line-total">
                  ${lineTotal(item).toFixed(2)}
                </span>
              </div>
            </article>
          ))}
        </div>
        <aside className="cart-summary">
          <div className="cart-summary__total">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary__total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link className="cart-summary__checkout" to="/checkout">
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </section>
  )
}

export default Cart
