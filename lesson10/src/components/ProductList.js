import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then(res => {
        if (!res.ok) throw new Error("Ошибка загрузки")
        return res.json()
      })
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className='product_list'>
      <h1>Услуги</h1>
      <div className='product_cards'>
        {products.map(elem => (
          <ProductCard
            key={elem._id}
            elem={elem}
            addToCart={addToCart}
            onDelete={(id) => setProducts(prev => prev.filter(p => p._id !== id))}
          />
        ))}
      </div>
    </div>
  )
}
