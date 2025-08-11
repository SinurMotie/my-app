import React, { useEffect, useState } from 'react'
import '../assets/productItem.css'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../Redux-store/ReduxStore';
import { click } from '../slices/SliceDisplayOne';
function ProductItem() {
  const selector1 = useSelector((state:RootState)=> state.display.none);
  const selector2 = useSelector((state:RootState)=> state.display.block);
  const dispatch = useDispatch();
  // params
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
  /*const sendCount = ()=>{
    if(paramId && paramId > 300 ){
      axios.get(`/products/${paramId}`).then((res) => setMyProduct(res.data)).catch((err)=> console.log(err))  
    }else{
      axios.get(`/main-cars/${paramId}`).then((res) => setMyProduct(res.data)).catch((err)=> console.log(err))  
    }
  }*/
  console.log(myProduct)
  return (
    <div id="container" className='color1' >
      <section id="item" className='color2 txt-color'>
        <div id="information">
          <section id="info-grid">
            <div className="row_one"><span>{myProduct? myProduct.title : 'none'}</span></div>
            <div className="row_one"><span>$ {myProduct? myProduct.price : 'none'}k</span></div>
            <div className="row_two"><p>{myProduct? myProduct.des : 'none'}</p></div>
            <button onClick={()=> dispatch(click())} style={{display: selector2}} type='submit' >Add-Cart</button>
            <section id='count-btn' style={{display: selector1}}>
              <span onClick={()=> dispatch(click())}>-</span>
              <span style={{left:'100px'}}>{myProduct? myProduct.count : 'none'}</span>
              <span style={{left:'200px'}}>+</span>
            </section>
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