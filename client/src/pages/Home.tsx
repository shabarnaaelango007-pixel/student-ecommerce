import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'
import './Home.css'

function Home() {
  return (
    <>
      <section className="store-hero">
        <div>
          <h1>Useful finds for every study day</h1>
          <p>Simple everyday products for school, work, and life.</p>
          <a className="store-hero__button" href="#products">Shop now</a>
        </div>
      </section>
      <section id="products" className="products-section">
        <h2>Products</h2>
        <div className="product-grid">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        </div>
      </section>
    </>
  )
}

export default Home
