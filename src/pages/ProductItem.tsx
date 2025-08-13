import React, { useEffect, useState } from 'react'
import '../assets/productItem.css'
import { useParams } from 'react-router-dom';
import axios from 'axios';
function ProductItem(){
  let idUser : any = '';
  if (sessionStorage.length > 0) {
   idUser = sessionStorage.getItem('status') 
  }
  const[errDis,setErr]=useState('none')
  const[transition , setTransition]=useState(0) 
  const [btnDis, setBtn]=useState('block')
  const [btnDis2, setBtn2]=useState('none')
  const[opa,setOpa]=useState('0')
    const clickBtn = (e: React.MouseEvent<HTMLElement>)=>{
      if (sessionStorage.length > 0) {
        btnDis === 'block' ? setBtn('none') : setBtn('block');
        btnDis2 === 'none' ? setBtn2('block') : /*myProduct.count == 0 ? */setBtn2('none')/* : setBtn2('block')*/;
        if (e.currentTarget.id === 'add') {
          axios.put(`/users/${idUser}`,{order:[{myProduct}]}).then((res)=> console.log(res.status)).catch((err)=>console.log(err.status))     
        }else if(e.currentTarget.id === 'less' && myProduct.count === 1){
          axios.delete(`/users/${idUser}/order/${id}`).then((res)=> console.log(res.status)).catch((err)=> console.log(err.status))
        }
      }else{
        setErr('block')
        setTimeout(() => {
          setTransition(0.7)
          setOpa('100')
        }, 200);
      }
    }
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
  return (
    <div id="container" className='color1' >
      <section id="item" className='color2 txt-color'>
        <div id="information">
          <section id="info-grid">
            <div className="row_one"><span>{myProduct? myProduct.title : 'none'}</span></div>
            <div className="row_one"><span>$ {myProduct? myProduct.price : 'none'}k</span></div>
            <div className="row_two"><p>{myProduct? myProduct.des : 'none'}</p></div>
            <button id='add' onClick={clickBtn} style={{display: btnDis}} >Add-Cart</button>
            <section id='count-btn' style={{display: btnDis2}}>
              <span id='less' onClick={clickBtn}>-</span>
              <span id='count'>{myProduct? myProduct.count : 'none'}</span>
              <span id='plus'>+</span>
            </section>
            <span id='err' style={{display:errDis,transition:`${transition}s`,opacity:opa}}>YOU MUST LOGIN OR SIGN-IN FIRST</span>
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