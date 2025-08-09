import React, { useEffect, useState } from 'react'
import '../assets/home.css'
import Cart from '../components/Cart'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { LocationEdit, Phone } from 'lucide-react'
import SellerCart from '../components/SellerCart'
function Home() {
  const [cart,setcart]=useState<any>([]);
  const [seller,setSeller]=useState<any>([]);
  const [knowledge,setKnowledge]=useState<any>([]);
  var numRandom : number = Math.floor(Math.random() *10);
  if (numRandom > 6) {
    numRandom = numRandom - 4;
  }
  useEffect(()=>{
    Promise.all([
      axios.get('/main-cars'),
      axios.get('/seller'),
      axios.get('/know')
    ]).then(
      axios.spread((carsref,sellerref,setknow)=>{
        setcart(carsref.data)
        setSeller(sellerref.data)
        setKnowledge(setknow.data)
      })).catch((err) => console.log(err))
     },[])
     let knowrndom = knowledge[numRandom];
     console.log(numRandom)
  return (
    <div id='home' className='color1 txt-color'>
      <header id='header'>
        <h1>BE THE BEST WITH <br/> HONDA</h1>
        <Link to={'Contact'}><button className='color2'>CONTACT-US</button></Link>
      </header>
      <section className='txt-color' id='body'>
        <div id='product-main'>
          <h1>CARS :</h1>
          <div id='products'>
            {cart.map((item : any)=>
              <Cart {...item}/>
            )}
          </div>
        </div>
        <div id='knowledge' className='color2'>
          <h1>knowledges :</h1>
          <p>
            {knowrndom? knowrndom.title : null}
          </p>
        </div>
        <div id='seller-sec'>
          <h1>OUR SELLERS :</h1>
          <div id='sellers'>
            {seller.map((item : any)=>
              <SellerCart {...item}/>
            )}
          </div>
        </div>
      </section>
      <footer id='footer' className='color2'>
        <div id='address'>
          <LocationEdit/>
          <span className='span-footer'>LONDON-TOWER STREET-NUMBER 120</span>
        </div>
        <div id='call'>
          <Phone></Phone>
          <span className='span-footer'>+65 256 23 11 458</span>
        </div>
      </footer>
    </div>
  )
}

export default Home

