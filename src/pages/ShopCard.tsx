import React from 'react'
import '../assets/shopCard.css'
import ShopCardItem from '../components/ShopCardItem'
function ShopCard() {
  return (
    <div id='shop-card' className='color1 txt-color'>
      <section id='carts'>
        <ShopCardItem/>
        <ShopCardItem/>
        <ShopCardItem/>
        <ShopCardItem/>
        <ShopCardItem/>
      </section>
      <section id='pay' className='color2'>
        <button>Pay-All</button>
        <p>YOUR TOTAL PAYMENT : 1000000$</p>
      </section>
    </div>
  )
}

export default ShopCard
