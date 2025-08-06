import React, { useState } from 'react'
import {Link as L} from 'react-router-dom'
import '../assets/colors.css'
import {Menu, ShoppingCart, User2} from 'lucide-react'
function Nav() {
  const[menuLeft,setdropdown]=useState<number>(100);
  const[display,setDisplay]=useState<string>('none');
  const[transition,setTransition]=useState<number>(1);
  const hamBtn = ()=>{
    setDisplay('block') 
    setTimeout(() => {
      setdropdown(menuLeft => menuLeft === 100 ? 70 : 100);
    }, 100);
    if (menuLeft === 70) {
      setTimeout(()=>{
        setDisplay('none')
      },1150)
    }
  }
  return (
    <div>
      <nav className='color4 txt-color'>
        <section id='title-sec'>
          <span id='nav-title'>HONDA</span>
        </section>
        <section id='op-sec'>
          <L to={'/'}><span className='menuhover'>HOME</span></L>
          <L to={'Shop'}><span className='menuhover'>SHOP</span></L>
          <L to={'Contact'}><span className='menuhover'>CONTACT</span></L>
          <L to={'ShopCard'}><ShoppingCart className='menuhover'></ShoppingCart></L>
          <L to={'Profile'}><User2 className='menuhover'></User2></L>
        </section>
        <section id='ham-sec'>
         <Menu onClick={hamBtn}></Menu>
        </section>
        <section id='ham-menu' className='color4' style={{left:`${menuLeft}%`,display:`${display}`,transition:`${transition}s`}}>
          <L to={'/'}><li>HOME</li></L>
          <L to={'Shop'}><li>SHOP</li></L>
          <L to={'Contact'}><li>CONTACT</li></L>
          <L to={'ShopCard'}><li><ShoppingCart></ShoppingCart><span className='menu-span'>SHOPPING-CART</span></li></L>
          <L to={'Profile'}><li><User2></User2><span className='menu-span'>PROFILE</span></li></L>
        </section>
      </nav>
    </div>
  )}

export default Nav
