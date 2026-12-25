import type { Product } from '../types/product'

export function filterProducts(
  products: Product[],
  searchText: string,
  selectedCategory: string,
) {
  const trimmedSearch = searchText.trim().toLowerCase()

  return products.filter((product) => {
    const matchesSearch =
      trimmedSearch === '' || product.name.toLowerCase().includes(trimmedSearch)
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory

    return matchesSearch && matchesCategory
  })
}
