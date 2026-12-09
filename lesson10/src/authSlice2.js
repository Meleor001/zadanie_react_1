import React from 'react'
import { createSlice , createAsyncThunk } from '@reduxjs/toolkit'



export default registerUser = createAsyncThunk("api/user/login" , async (formData , error)=>{
    try {
    const response = await fetch("http://localhost:5000/api/user/login" , {
        method: "POST",
        body: formData
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || "Ошибка при регистрации")
    }

    localStorage.setItem("token" , data.token)
     
    return data
  } catch (error) {
    return error(error.message)
  }

}) 
  

