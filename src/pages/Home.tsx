import React from 'react'
import '../assets/home.css'
import Cart from '../components/Cart'
import { Link } from 'react-router-dom'
function Home() {
  return (
    <div id='home'>
      <header id='header' className='txt-color'>
        <h1>BE THE BEST WITH <br/> HONDA</h1>
        <Link to={'Contact'}><button className='color3'>CONTACT-US</button></Link>
      </header>
      <section>
        <div id='product-main'>
          <h1>Cars :</h1>
          <div>
            <section><Cart/></section>
            <section><Cart/></section>
            <section><Cart/></section>
            <section><Cart/></section>
            <section><Cart/></section>
            <section><Cart/></section>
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
