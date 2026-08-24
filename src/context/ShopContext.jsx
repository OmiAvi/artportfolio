import { createContext, useContext, useMemo, useState } from 'react'
import { useServerFn } from '@tanstack/react-start'
import { saveOrder } from '../server/orders'

const ShopContext = createContext(null)

export function ShopProvider({ children }) {
  const saveOrderFn = useServerFn(saveOrder)
  const [items, setItems] = useState([]) // [{ work, qty }]
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [receipt, setReceipt] = useState(null) // completed order, shown in the printer

  const addItem = (work) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.work.id === work.id)
      if (existing) {
        return prev.map((i) => (i.work.id === work.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { work, qty: 1 }]
    })
    setCartOpen(true)
  }

  const removeItem = (workId) => {
    setItems((prev) => prev.filter((i) => i.work.id !== workId))
  }

  const setQty = (workId, qty) => {
    if (qty < 1) return removeItem(workId)
    setItems((prev) => prev.map((i) => (i.work.id === workId ? { ...i, qty } : i)))
  }

  const clearCart = () => setItems([])

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.work.price * i.qty, 0),
    [items],
  )
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items])

  const beginCheckout = () => {
    setCartOpen(false)
    setCheckoutOpen(true)
  }

  const completeOrder = () => {
    const tax = Math.round(subtotal * 0.0875 * 100) / 100
    const order = {
      id: `YM-${Math.floor(100000 + Math.random() * 900000)}`,
      items: items.map((i) => ({ title: i.work.title, price: i.work.price, qty: i.qty })),
      subtotal,
      tax,
      total: Math.round((subtotal + tax) * 100) / 100,
      date: new Date(),
    }
    setReceipt(order)
    setCheckoutOpen(false)
    clearCart()

    // Persist to D1 in the background — a demo order that fails to save
    // shouldn't block the receipt animation the user is here to see.
    saveOrderFn({ data: order }).catch((err) => {
      console.error('Failed to save order:', err)
    })
  }

  const closeReceipt = () => setReceipt(null)

  const value = {
    items,
    addItem,
    removeItem,
    setQty,
    clearCart,
    subtotal,
    count,
    cartOpen,
    setCartOpen,
    checkoutOpen,
    setCheckoutOpen,
    beginCheckout,
    completeOrder,
    receipt,
    closeReceipt,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within a ShopProvider')
  return ctx
}
