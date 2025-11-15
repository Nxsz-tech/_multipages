import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home'
import Components from './pages/Components'
import Animation from './pages/Animation'
import Calculator from './pages/Calculator'
import ForwardToHome from './pages/ForardToHome';
import AppLayout from './layouts/AppLayout';
import Todos from './pages/Todos';
import ProductsPage from './pages/Products';
import Carts from './pages/Carts'
import Login from './pages/Logins/Login'
import { useState, useEffect } from 'react';

import { fetchProducts } from './data/products';


function App() {

  const [token, setToken] = useState('')
  const [role, setRole] = useState('')





  const [Products, setProducts] = useState([])
  const [carts, setCarts] = useState([])


  useEffect(() => setProducts(fetchProducts()), [])
  useEffect(() => console.log(Products), [Products])

  if (token === '') {
    return (<Login setToken={setToken} setRole= {setRole} />)
  } else {
    return (
      <BrowserRouter basename='/_multipages/'>
        <Routes>
          <Route element={<AppLayout Products={Products} carts={carts} setToken={setToken} />}>
            <Route path='home' element={<Home />} />
            <Route path='components' element={<Components />} />
            <Route path='animation' element={<Animation />} />
            <Route path='calculator' element={<Calculator />} />
            <Route path='todos' element={<Todos />}></Route>
            <Route path='products' element={<ProductsPage products={Products} carts={carts} setCarts={setCarts} />} />
            <Route path='carts' element={<Carts carts={carts} setCarts={setCarts} />} />
            <Route path='*' element={<ForwardToHome />} />
          </Route>
        </Routes>
      </BrowserRouter>

    );
  }

};

export default App
