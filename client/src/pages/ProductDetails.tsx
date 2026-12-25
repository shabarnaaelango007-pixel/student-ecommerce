import { Link, useParams } from 'react-router-dom'
import { mockProducts } from '../data/mockProducts'
import { useCart } from '../hooks/useCart'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const product = mockProducts.find((item) => item.id === id)

  if (!product) {
    return (
      <section className="product-details product-details--missing">
        <h1>Product not found</h1>
        <Link to="/">Back to Home</Link>
      </section>
    )
  }

  return (
    <section className="product-details">
      <Link className="product-details__back" to="/">
        Back to products
      </Link>
      <div className="product-details__layout">
        <img
          src={product.imageUrl}
          alt=""
          className="product-details__image"
        />
        <div className="product-details__content">
          <h1>{product.name}</h1>
          <p className="product-details__category">{product.category}</p>
          <p className="product-details__price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <button type="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
