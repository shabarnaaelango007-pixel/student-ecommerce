import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/mockProducts'
import { filterProducts } from '../utils/filterProducts'
import './Home.css'

function Home() {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => [...new Set(mockProducts.map((product) => product.category))].sort(),
    [],
  )
  const filteredProducts = filterProducts(
    mockProducts,
    searchText,
    selectedCategory,
  )

  const clearFilters = () => {
    setSearchText('')
    setSelectedCategory('All')
  }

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
        <div className="products-toolbar" aria-label="Product filters">
          <label className="products-toolbar__field">
            <span>Search</span>
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search product names"
            />
          </label>
          <label className="products-toolbar__field">
            <span>Category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="All">All</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="products-result-count" aria-live="polite">
          Showing {filteredProducts.length} of {mockProducts.length} products
        </p>
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="products-empty">
            <p>No products found</p>
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export default Home
