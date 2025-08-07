import React, { useEffect, useState } from 'react'
import '../assets/shop.css'
import axios from 'axios'
import ProCart from '../components/ProCart'
function Shop() {
  const[products,setproduct]=useState<any>([])
  useEffect(()=>{
    axios.get('/products').then((res) => setproduct(res.data)).catch((err)=> console.log(err))
  },[])
  console.log(products)
  return (
    <div className='color1' id='shop-content'>
      <section id='shop-grid'>
        {products.map((item :any)=>
            <ProCart {...item}/>
        )}
      </section>
    </div>
  )
}

export default Shop
