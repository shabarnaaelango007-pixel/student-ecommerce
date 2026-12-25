import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { lineTotal } from '../utils/cart'
import {
  validateCheckout,
  validateCheckoutField,
  type CheckoutErrors,
  type CheckoutField,
  type CheckoutValues,
} from '../utils/validateCheckout'
import './Checkout.css'

const emptyValues: CheckoutValues = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
}

function Checkout() {
  const { items, total } = useCart()
  const [values, setValues] = useState<CheckoutValues>(emptyValues)
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const [orderReady, setOrderReady] = useState(false)
  const submitted = useRef(false)

  if (items.length === 0) {
    return (
      <section className="checkout-page">
        <h1>Checkout</h1>
        <div className="checkout-empty">
          <p>Your cart is empty.</p>
          <Link to="/">Return to Home</Link>
        </div>
      </section>
    )
  }

  const updateField = (field: CheckoutField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const showFieldError = (field: CheckoutField) => {
    const error = validateCheckoutField(field, values[field])
    setErrors((current) => ({ ...current, [field]: error }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitted.current) {
      return
    }

    const nextErrors = validateCheckout(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    submitted.current = true
    setOrderReady(true)
  }

  const fieldError = (field: CheckoutField) =>
    errors[field] ? <p className="checkout-field-error">{errors[field]}</p> : null

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-payment-note">
        Mock payment only. Do not enter card details.
      </p>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit} noValidate>
          <h2>Delivery details</h2>

          <label>
            Full name
            <input
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              onBlur={() => showFieldError('fullName')}
              aria-invalid={Boolean(errors.fullName)}
            />
            {fieldError('fullName')}
          </label>

          <label>
            Email
            <input
              type="email"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
              onBlur={() => showFieldError('email')}
              aria-invalid={Boolean(errors.email)}
            />
            {fieldError('email')}
          </label>

          <label>
            Phone
            <input
              value={values.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              onBlur={() => showFieldError('phone')}
              aria-invalid={Boolean(errors.phone)}
            />
            {fieldError('phone')}
          </label>

          <label>
            Address
            <input
              value={values.address}
              onChange={(event) => updateField('address', event.target.value)}
              onBlur={() => showFieldError('address')}
              aria-invalid={Boolean(errors.address)}
            />
            {fieldError('address')}
          </label>

          <div className="checkout-form-row">
            <label>
              City
              <input
                value={values.city}
                onChange={(event) => updateField('city', event.target.value)}
                onBlur={() => showFieldError('city')}
                aria-invalid={Boolean(errors.city)}
              />
              {fieldError('city')}
            </label>

            <label>
              Postal code
              <input
                value={values.postalCode}
                onChange={(event) => updateField('postalCode', event.target.value)}
                onBlur={() => showFieldError('postalCode')}
                aria-invalid={Boolean(errors.postalCode)}
              />
              {fieldError('postalCode')}
            </label>
          </div>

          <button type="submit" disabled={orderReady}>
            Submit order
          </button>
          {orderReady && (
            <p className="checkout-ready" role="status">
              Order ready to submit
            </p>
          )}
        </form>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          {items.map((item) => (
            <div className="checkout-summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>${lineTotal(item).toFixed(2)}</strong>
            </div>
          ))}
          <div className="checkout-summary-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Checkout
