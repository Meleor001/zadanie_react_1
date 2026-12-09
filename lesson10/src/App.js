import './App.css';
import { Route, Routes, Link } from 'react-router-dom';
import { useState } from 'react';
import ProductList from './components/ProductList';
import About from './components/About';
import ProductPage from './components/ProductPage';
import Cart from './components/Cart';
import Auth from './components/Auth';
import Reg from './components/Reg';
import AddProduct from './components/AddProduct';

function App() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || []
  })

  const addToCart = (item) => {
    const exists = cart.find(el => el._id === item._id)
    if (exists) {
      alert("Товар уже в корзине")
      return
    }
    const updated = [...cart, item]
    setCart(updated)
    localStorage.setItem("cart", JSON.stringify(updated))
  }

  return (
    <div className="App">
      <header>
        <div className='logo'></div>
        <div className='navigation'>
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to="#">Contacts</Link>
          <Link to='/cart'>Cart</Link>
          <Link to='/reg'>Reg</Link>
          <Link to='/auth'>Auth</Link>
          <Link to='/addproduct'>Добавить</Link>
        </div>
        <div className='btns_header'></div>
      </header>

      <main>
        <Routes>
          <Route path='/' element={<ProductList addToCart={addToCart}/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/product/:id' element={<ProductPage/>}/>
          <Route path='/cart' element={<Cart cart={cart}/>}/>
          <Route path='/auth' element={<Auth/>}/>
          <Route path='/reg' element={<Reg/>}/>
          <Route path='/addproduct' element={<AddProduct/>}/>
        </Routes>
      </main>
    </div>
  );
}

export default App;
