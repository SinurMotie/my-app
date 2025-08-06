import React from 'react'
import {Routes , Route as R} from 'react-router-dom'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import Contact from '../pages/Contact'
import ShopCard from '../pages/ShopCard'
import Profile from '../pages/Profile'
import '../assets/index.css'
import ProductItem from '../pages/ProductItem'
function Content() {
  return (
    <div id='content'>
      <Routes>
        <R path='/' element={<Home/>}></R>
        <R path='Shop' element={<Shop/>}></R>
        <R path='Contact' element={<Contact/>}></R>
        <R path='ShopCard' element={<ShopCard/>}></R>
        <R path='Profile' element={<Profile/>}></R>
        <R path='ProductItem' element={<ProductItem/>}></R>
      </Routes>
    </div>
  )
}

export default Content
