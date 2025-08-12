import React, { use, useEffect, useState } from 'react'
import '../assets/shopCard.css'
import ShopCardItem from '../components/ShopCardItem'
import axios from 'axios';
function ShopCard() {
  const [shopcart , setShopCart] = useState<any[]>([]);
  const[err,setErr]=useState<any>()
  useEffect(()=>{
    setTimeout(() => {
      axios.get(`/users/${status}`).then((res) => setShopCart(res.data.order)).catch((err) => setErr(err))
    }, 300);
  },[shopcart.length])
  // get sessionStorage value
     const[users,setUsers]=useState<any[]>([]);
     const[status,setStatus]=useState<any>();
      useEffect(()=>{
        if (sessionStorage.length > 0) {
          let s = sessionStorage.getItem('status');
        if ( s === 'sign-in') {
          asyFunc()
        }
        else {
          setStatus(s)
        }
      }
     },[users.length])
     // async function
     const asyFunc = async ()=>{
      try{
        const res = await axios.get('/users');
        const fetchedUsers = res.data;
        setUsers(fetchedUsers);
        const last = fetchedUsers.at(-1).id;
        setStatus(last ?? null)
      }catch(err){console.log(err)}
     }
     console.log(shopcart)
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
