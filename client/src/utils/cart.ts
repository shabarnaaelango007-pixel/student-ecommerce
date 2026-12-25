import type { CartItem } from '../types/cart'
import type { Product } from '../types/product'

export function roundMoney(amount: number) {
  return Math.round((amount + Number.EPSILON) * 100) / 100
}

export function addItem(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.id === product.id)

  if (existing) {
    return items.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    )
  }

  return [
    ...items,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1,
    },
  ]
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.id !== productId)
}

export function updateQuantity(
  items: CartItem[],
  productId: string,
  quantity: number,
): CartItem[] {
  // Quantity below 1 is clamped to 1; only Remove deletes a cart item.
  const safeQuantity = quantity < 1 ? 1 : quantity

  return items.map((item) =>
    item.id === productId ? { ...item, quantity: safeQuantity } : item,
  )
}

export function lineTotal(item: CartItem) {
  return roundMoney(item.price * item.quantity)
}

export function subtotal(items: CartItem[]) {
  return roundMoney(items.reduce((total, item) => total + lineTotal(item), 0))
}

export function total(items: CartItem[]) {
  return roundMoney(subtotal(items))
}

export function itemCount(items: CartItem[]) {
  return items.reduce((count, item) => count + item.quantity, 0)
}
