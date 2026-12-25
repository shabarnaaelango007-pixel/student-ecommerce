import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'
import './Home.css'

function Home() {
  return (
    <section>
      <h1>Products</h1>
      <div className="product-grid">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default Home
