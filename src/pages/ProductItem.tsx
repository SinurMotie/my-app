import React, { useEffect, useState } from 'react'
import '../assets/productItem.css'
import { useParams } from 'react-router-dom';
import axios from 'axios';
function ProductItem() {
  const {id} =useParams();
  const [myProduct , setMyProduct]=useState<any>();
  const paramId = id ? parseInt(id) : null ;
  useEffect(()=>{
    if(paramId && paramId > 300 ){
      axios.get(`/products/${paramId}`).then((res) => setMyProduct(res.data)).catch((err)=> console.log(err))  
    }else{
      axios.get(`/main-cars/${paramId}`).then((res) => setMyProduct(res.data)).catch((err)=> console.log(err))  
    }
  },[])
  console.log(myProduct)
  return (
    <div id="container" className='color1' >
      <section id="item" className='color2 txt-color'>
        <div id="information">
          <section id="info-grid">
            <div className="row_one"><span>{myProduct? myProduct.title : 'none'}</span></div>
            <div className="row_one"><span>$ {myProduct? myProduct.price : 'none'}k</span></div>
            <div className="row_two"><p>{myProduct? myProduct.des : 'none'}</p></div>
            <button style={{display:'none'}}>Add-Cart</button>
            <div id='count-btn'>
              <span>-</span>
              <span style={{backgroundColor:'#6e6e6c'}}>{myProduct? myProduct.count : 'none'}</span>
              <span>+</span>  
            </div>
          </section>
        </div>
        <div id="img">
          <img src={myProduct? myProduct.img : 'none'} alt="llllllllll" />
        </div>
      </section>
    </div>
  )
}

export default ProductItem