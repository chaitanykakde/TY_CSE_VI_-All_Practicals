import { useMemo, useState } from 'react'
import PracticalShell from '../../components/PracticalShell'

const products = [
  { id: 'p1', name: 'Organic Apples', price: 120, image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=300&q=80' },
  { id: 'p2', name: 'Fresh Bananas', price: 60, image: 'https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=300&q=80' },
  { id: 'p3', name: 'Brown Eggs (12)', price: 95, image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=300&q=80' },
  { id: 'p4', name: 'Whole Wheat Bread', price: 55, image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=300&q=80' },
  { id: 'p5', name: 'Farm Milk (1L)', price: 48, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80' },
  { id: 'p6', name: 'Tomatoes', price: 40, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=300&q=80' },
]

function Practical16GroceryApp() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const changeQuantity = (id, type) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: type === 'inc' ? item.qty + 1 : item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const totalItems = useMemo(() => cart.reduce((total, item) => total + item.qty, 0), [cart])
  const totalAmount = useMemo(() => cart.reduce((total, item) => total + item.qty * item.price, 0), [cart])

  return (
    <PracticalShell id={16} title="Amazon-Inspired Grocery Mini Store" description="S2 CO3, CO5: Product cards, cart actions and quantity controls.">
      <div className="mb-4 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-white">
        <h2 className="text-lg font-semibold">FreshBasket Store</h2>
        <div className="rounded-full bg-blue-600 px-3 py-1 text-sm">Cart: {totalItems} items</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <img src={product.image} alt={product.name} className="h-36 w-full object-cover" />
              <div className="space-y-2 p-4">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Rs. {product.price}</p>
                <button onClick={() => addToCart(product)} className="w-full rounded-lg bg-amber-500 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-400">
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <h3 className="text-lg font-semibold">Cart Summary</h3>
          <ul className="mt-3 space-y-2">
            {cart.map((item) => (
              <li key={item.id} className="rounded-lg bg-white p-3 text-sm dark:bg-slate-900">
                <div className="flex justify-between">
                  <span>{item.name}</span>
                  <span>Rs. {item.price * item.qty}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => changeQuantity(item.id, 'dec')} className="rounded bg-slate-200 px-2 dark:bg-slate-700">-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQuantity(item.id, 'inc')} className="rounded bg-slate-200 px-2 dark:bg-slate-700">+</button>
                </div>
              </li>
            ))}
            {!cart.length && <li className="text-sm text-slate-500">Your cart is empty.</li>}
          </ul>
          <div className="mt-4 rounded-lg bg-slate-900 p-3 text-sm text-white">
            <p>Total Products: {cart.length}</p>
            <p>Total Units: {totalItems}</p>
            <p className="font-semibold text-emerald-300">Payable: Rs. {totalAmount}</p>
          </div>
        </aside>
      </div>
    </PracticalShell>
  )
}

export default Practical16GroceryApp
