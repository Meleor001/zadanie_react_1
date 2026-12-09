import React from 'react'

export default function Cart({ cart }) {
  return (
    <div>
      {cart.length === 0 ? (
        <div className='empty_cart'>
          <h1>Корзина пуста</h1>
          <img src='/cart1.png' alt='empty cart'/>
        </div>
      ) : (
        cart.map((elem, index) => (
          <div key={elem._id || index} className='cart_card'>
            <div className='cart_image'>
              {elem.image && <img src={elem.image} alt={elem.title}/>}
            </div>
            <div className='cart_info'>
              <h2>{elem.title}</h2>
              <p>{elem.price} ₸</p>
            </div>
            <div className='cart_quantity'>
              <div>-</div>
              <div>0</div>
              <div>+</div>
            </div>
            <span className='close'>✕</span>
          </div>
        ))
      )}
    </div>
  )
}
