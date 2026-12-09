import React, { useState } from 'react'

export default function Reg() {
  const [firstname, setFirstName] = useState("")
  const [lastname, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = async () => {
    if (!firstname || !lastname || !email || !password) {
      alert("Заполните все поля")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { 'Content-Type': "application/json" },
        body: JSON.stringify({ firstName: firstname, lastName: lastname, email, password })
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.message || "Ошибка регистрации")

      localStorage.setItem("token", data.token)
      alert("Регистрация прошла успешно!")
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className='auth_box'>
      <div>
        <label>Имя</label>
        <input type='text' placeholder='Имя' onChange={(e) => setFirstName(e.target.value)}/>
      </div>
      <div>
        <label>Фамилия</label>
        <input type='text' placeholder='Фамилия' onChange={(e) => setLastName(e.target.value)}/>
      </div>
      <div>
        <label>Email</label>
        <input type='email' placeholder='Email' onChange={(e) => setEmail(e.target.value)}/>
      </div>
      <div>
        <label>Пароль</label>
        <input type='password' placeholder='Пароль' onChange={(e) => setPassword(e.target.value)}/>
      </div>
      <button onClick={handleRegister}>Зарегистрироваться</button>
    </div>
  )
}
