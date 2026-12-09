import { useState } from 'react';
import './AddProduct.css';

export default function AddProduct() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [price, setPrice] = useState("")
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAddProduct = async () => {
    if (!title || !description || !category || !price) {
      alert("Заполните все обязательные поля")
      return
    }

    const token = localStorage.getItem("token")
    if (!token) {
      alert("Сначала войдите в аккаунт")
      return
    }

    const formData = new FormData()
    formData.append("title", title)
    formData.append("description", description)
    formData.append("category", category)
    formData.append("price", price)
    if (image) formData.append("image", image)

    try {
      setLoading(true)
      const res = await fetch("http://localhost:5000/api/services", {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` },
        body: formData
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Ошибка")

      alert("Услуга добавлена!")
      setTitle("")
      setDescription("")
      setCategory("")
      setPrice("")
      setImage(null)
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-product-page">
      <div className="add-product-container">

        <div className="add-product-header">
          <div className="add-product-icon">+</div>
          <div>
            <span className="add-product-label">УПРАВЛЕНИЕ УСЛУГАМИ</span>
            <h1>Добавить услугу</h1>
            <p>Заполните данные о новой услуге</p>
          </div>
        </div>

        <div className="add-product-form">

          <div className="form-section">
            <div className="section-heading">
              <span className="section-number">01</span>
              <div>
                <h2>Основная информация</h2>
                <p>Название и описание услуги</p>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Название <span>*</span></label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Введите название"/>
              </div>
              <div className="form-group full-width">
                <label>Описание <span>*</span></label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание услуги..." rows="4"/>
              </div>
            </div>
          </div>

          <div className="form-divider"></div>

          <div className="form-section">
            <div className="section-heading">
              <span className="section-number">02</span>
              <div>
                <h2>Категория и цена</h2>
                <p>Укажите категорию и стоимость</p>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Категория <span>*</span></label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Например, Дизайн"/>
              </div>
              <div className="form-group">
                <label>Цена <span>*</span></label>
                <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0"/>
              </div>
            </div>
          </div>

          <div className="form-divider"></div>

          <div className="form-section">
            <div className="section-heading">
              <span className="section-number">03</span>
              <div>
                <h2>Изображение</h2>
                <p>Загрузите фото (необязательно)</p>
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Изображение</label>
                <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}/>
              </div>
            </div>
          </div>

          <div className="form-footer">
            <p><span>*</span> Обязательные поля</p>
            <button onClick={handleAddProduct} disabled={loading}>
              {loading ? "Добавление..." : "Добавить услугу"}
              {!loading && <span>→</span>}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
