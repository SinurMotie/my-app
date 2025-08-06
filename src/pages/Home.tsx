import React, { useEffect, useState } from 'react'
import '../assets/home.css'
import Cart from '../components/Cart'
import { Link } from 'react-router-dom'
import axios from 'axios'
function Home() {
  const [cart,setcart]=useState<any>([])
  useEffect(()=>{ axios.get('/cars').then((res) => setcart(res.data)).catch((err) => console.log(err)) },[])
  console.log(cart)
  return (
    <div id='home'>
      <header id='header' className='txt-color'>
        <h1>BE THE BEST WITH <br/> HONDA</h1>
        <Link to={'Contact'}><button className='color3'>CONTACT-US</button></Link>
      </header>
      <section className='txt-color'>
        <div id='product-main'>
          <h1>Cars :</h1>
          <div id='products'>
            {cart.map((item : any)=>
              <Cart {...item}/>
            )}
          </div>
        </div>
        <div>knowledges</div>
        <div>our seller</div>
        <div>about us</div>
      </section>
      <footer></footer>
    </div>
  )
}

export default Home
