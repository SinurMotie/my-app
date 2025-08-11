import React, { useEffect, useState } from 'react'
import '../assets/shopCard.css'
import ShopCardItem from '../components/ShopCardItem'
import axios from 'axios';
function ShopCard() {
  const [shopcart , setShopCart] = useState<any[]>([]);
  const[err,setErr]=useState<any>()
  useEffect(()=>{
    axios.get('/users/4bb6').then((res) => setShopCart(res.data.order)).catch((err) => setErr(err))
  },[])
  console.log(shopcart)
  //console.log(err.message)
  return (
    <div id='shop-card' className='color1 txt-color'>
      <section id='shop-message' style={{display:'none'}}>YOU DONT HAVE ANY ORDER</section>
      <section id='carts'>
        {shopcart.map((item : any) => <ShopCardItem {...item}/>)}
      </section>
      <section id='pay' className='color2'>
        <button>Pay-All</button>
        <p>YOUR TOTAL PAYMENT : 1000000$</p>
      </section>
    </div>
  )
}

export default ShopCard
