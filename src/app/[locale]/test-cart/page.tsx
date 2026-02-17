'use client'
import { useCart } from '@/contexts/CartContext'

export default function TestPage() {
  const { cart, loading } = useCart()
  
  return (
    <div className="p-8">
      <h1>🧪 initCart тест</h1>
      <pre>{JSON.stringify({ cart, loading }, null, 2)}</pre>
    </div>
  )
}