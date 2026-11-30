import { useEffect, useState } from 'react'
import { api } from './api'

export default function App() {
  if (window.location.search.includes('logout')) { localStorage.removeItem('wts_token'); window.location.replace('/app.html'); return null }
  const [products, setProducts] = useState<any[]>([])
  const [cart, setCart] = useState<any[]>(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  const [checkout, setCheckout] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })

  useEffect(() => { api('/products').then(setProducts).catch(() => {}) }, [])
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)) }, [cart])

  const add = (p: any) => setCart((c) => {
    const e = c.find((x) => x.id === p.id)
    if (e) return c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x)
    return [...c, { ...p, qty: 1 }]
  })
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const placeOrder = async () => {
    await api('/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, total, items: cart.map((i) => ({ id: i.id, qty: i.qty, price: i.price })) }) })
    setCart([]); setCheckout(false); alert('Order placed')
  }

  if (checkout) {
    return (
      <div className="container">
        <h2>Checkout</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <button className="primary" onClick={placeOrder}>Place Order (PKR {total})</button>
          <button onClick={() => setCheckout(false)}>Back</button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>WTS Store</h1>
      <p>Cart: {cart.length} items — PKR {total} <button onClick={() => setCheckout(true)} disabled={!cart.length}>Checkout</button></p>
      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <strong>PKR {p.price}</strong>
            <div><button onClick={() => add(p)}>Add to cart</button></div>
          </div>
        ))}
      </div>
    </div>
  )
}
