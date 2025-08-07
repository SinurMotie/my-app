import React from 'react'
import '../assets/cart.css'
import { Link } from 'react-router-dom'
function ProCart({title,price,img}: any) {
  return (
    <div id='pro-cart' className='color2'>
        <Link to='/ProductItem'>
        <div id='product-div' className='txt-color'>
            <img src={img} alt="" />
            <span id='title'>{title}</span>
            <span id='price'>{price}k$</span>
        </div>
        </Link>
    </div>
  )
}

export default ProCart
