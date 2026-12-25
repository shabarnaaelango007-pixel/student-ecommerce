import { useState, type PropsWithChildren } from 'react'
import type { CartItem } from '../types/cart'
import { CartContext, type CartContextValue } from './cartContext'
import {
  addItem,
  itemCount,
  removeItem,
  subtotal,
  total,
  updateQuantity,
} from '../utils/cart'

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>([])

  const value: CartContextValue = {
    items,
    addToCart: (product) =>
      setItems((currentItems) => addItem(currentItems, product)),
    removeFromCart: (productId) =>
      setItems((currentItems) => removeItem(currentItems, productId)),
    setItemQuantity: (productId, quantity) =>
      setItems((currentItems) =>
        updateQuantity(currentItems, productId, quantity),
      ),
    subtotal: subtotal(items),
    total: total(items),
    itemCount: itemCount(items),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
