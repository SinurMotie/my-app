import React from 'react'
import '../assets/cart.css'
import { Link } from 'react-router-dom'
function Cart({title,price,img}: any) {
  return (
    <div id='cart' className='color2'>
      <Link to='/ProductItem'>
        <div id='pro-main-img'>
        <img src={img} alt="" />
      </div>
      <div id='pro-main-title'>
        <span>{title}</span>
        <span>{price}k$</span>
      </div>
      </Link>
    </div>
  )
}
export default Cart
