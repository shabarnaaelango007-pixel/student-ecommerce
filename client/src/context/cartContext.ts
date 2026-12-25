import { createContext } from 'react'
import type { CartItem } from '../types/cart'
import type { Product } from '../types/product'

export interface CartContextValue {
  items: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  setItemQuantity: (productId: string, quantity: number) => void
  subtotal: number
  total: number
  itemCount: number
}

export const CartContext = createContext<CartContextValue | undefined>(undefined)
