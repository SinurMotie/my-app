import React from 'react'
import '../assets/shopCard.css'
import { Link } from 'react-router-dom'
function ShopCardItem({id,title,price,count,img}:any) {
  let num = count;
  return (
    <div id='shop-cart-item' className='color2 txt-color'>
      <Link to={`/${id}`}></Link>
      <img src={img} alt="" />
      <section id='title'>
        <p>{title}</p>
        <p>${price}k</p>
      </section>
      <section id='numberOf'>
        <span>-</span>
        <span style={{backgroundColor:'#6e6e6c'}}>{num}</span>
        <span>+</span>  
      </section>
    </div>
  )
}

export default ShopCardItem
