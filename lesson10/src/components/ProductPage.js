import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProductPage() {
  const { id } = useParams()
  const [service, setService] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:5000/api/services/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Не удалось загрузить")
        return res.json()
      })
      .then(data => setService(data))
      .catch(err => setError(err.message))
  }, [id])

  if (error) return <p>{error}</p>
  if (!service) return <p>Загрузка...</p>

  const getImageUrl = (image) => {
    if (!image) return null
    const filename = image.replace('./uploads/', '').replace('uploads/', '')
    return `http://localhost:5000/uploads/${filename}`
  }

  const imageUrl = getImageUrl(service.image)

  return (
    <div className='card'>
      {imageUrl && <img src={imageUrl} alt={service.title}/>}
      <h2>{service.title}</h2>
      <p>{service.description}</p>
      <p>Категория: {service.category}</p>
      <p>Цена: {service.price} ₸</p>
    </div>
  )
}
