
import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ elem, addToCart, onDelete }) {
  const handleRemoveProduct = async (id) => {
    const token = localStorage.getItem("token")
    if (!token) {
      alert("Сначала войдите в аккаунт")
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/services/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        }
      )

      if (response.ok) {
        if (onDelete) onDelete(id)
      }
    } catch (err) {
    }
  }

  const getImageUrl = (image) => {
    if (!image) return null
    const filename = image.replace('./uploads/', '').replace('uploads/', '')
    return `http://localhost:5000/uploads/${filename}`
  }

  const imageUrl = getImageUrl(elem.image)

  return (
    <>
      <Link to={`/product/${elem._id}`}>
        <div className='card'>
          <div className='card_top'>
            {imageUrl && <img src={imageUrl} alt={elem.title} />}
          </div>
          <div className='card_bottom'>
            <h2>{elem.title}</h2>
            <p>{elem.price} Р</p>
          </div>
        </div>
      </Link>
      <button onClick={() => addToCart({ ...elem, image: imageUrl })}>Add to cart</button>
      <button onClick={() => { handleRemoveProduct(elem._id) }}>Удалить товар</button>
    </>
  )
}
