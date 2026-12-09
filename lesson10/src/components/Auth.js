import React, { useState } from 'react'

export default function Auth() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Заполните все поля")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { 'Content-Type': "application/json" },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.message || "Ошибка входа")

      localStorage.setItem("token", data.token)
      alert("Вход выполнен!")
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className='auth_box'>
      <div>
        <label>Email</label>
        <input type='email' placeholder='Email' onChange={(e) => setEmail(e.target.value)}/>
      </div>
      <div>
        <label>Пароль</label>
        <input type='password' placeholder='Пароль' onChange={(e) => setPassword(e.target.value)}/>
      </div>
      <button onClick={handleLogin}>Войти</button>
    </div>
  )
}
