import { Link } from 'react-router-dom'
import type { Product } from '../types/product'
import { useCart } from '../hooks/useCart'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  return (
    <article className="product-card">
      <img src={product.imageUrl} alt="" className="product-card__image" />
      <p className="product-card__category">{product.category}</p>
      <h2 className="product-card__name">
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h2>
      <p className="product-card__price">${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </article>
  )
}

export default ProductCard
