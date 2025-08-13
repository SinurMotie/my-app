import React, { use, useEffect, useState } from 'react'
import '../assets/shopCard.css'
import ShopCardItem from '../components/ShopCardItem'
import LogUser from '../api/UserLoginOrder';
function ShopCard() {
  const [shopcart , setShopCart] = useState<any[]>([]);
  const[cart,setCart]=useState<any[]>([]);
  let sum : any = 0;
  useEffect(()=>{
      if(sessionStorage.length > 0){
        const session = sessionStorage.getItem('status')
        LogUser(session).then((res) => setShopCart([...res]))
        if (shopcart.length > 0) {
          setCart(shopcart)
        }
        }},[shopcart.length])
        for (let index = 0; index < cart.length; index++) {
          let price = Math.floor(cart[index].price)
          sum = sum + price;
        }
  return (
    <div id='shop-card' className='color1 txt-color'>
      <section id='carts'>
        {cart.map((item : any) => <ShopCardItem {...item}/>)}
        {cart.length === 0 ? <p>YOU DONT HAVE ANY ORDER</p> : ''}
      </section>
      <section id='pay' className='color2'>
        <button>Pay-All</button>
        <p>YOUR TOTAL PAYMENT : {sum} k$</p>
      </section>
    </div>
  )
}

export default ShopCard
