import React, { useEffect, useRef, useState } from 'react'
import '../assets/profile.css'
import { User } from 'lucide-react'
import LogUserinfo from '../api/UserLogin';
import axios from 'axios';
import status from '../slices/SliceStatus';
function ProfileCart() {
  // profile cart changes
  const ref1 : any  = useRef(null);
  const ref2 : any  = useRef(null);
  const[status,setStatus]=useState<any>();
  const[statusPass,setStatusPass]=useState<any>();
  const[txtcolor,setTxt]=useState<string>('');
  const send =async (e : any)=>{
    try{
    let id = sessionStorage.getItem('status');
    if (e === 1) {
     let value : string= ref1.current.value; 
        await axios.patch(`/users/${id}`,{address : value})
        setStatus(ref1.current.value)
        ref1.current.value ='';    
    }
    if (e === 2) {
      if (ref2.current.value.length < 5) {
        setStatusPass('must be least 5')
        setTxt('red')
      }else if (ref2.current.value.length < 5 && ref2.current.value.length < 15) {
        setStatusPass('must be max 14')
        setTxt('red')
      }
      if (ref2.current.value.length > 5 && ref2.current.value.length < 15) {
       let passValue : string= ref2.current.value; 
        await axios.patch(`/users/${id}`,{password : passValue,confirmPass : passValue})
        setStatusPass('SUCSESSFULLY CHANGED')
        setTxt('lightgreen')
        setTimeout(() => {
          setStatusPass('')
        }, 1000);
        ref2.current.value =''; 
      }
    }
    }catch(err){console.log(err)}
  }
  // titles display
  const[first,setFirst]=useState<string>('block');
  const[second,setSecond]=useState<string>('none');
  const[third,setthird]=useState<string>('none');
  const click1 = ()=>{setFirst('block');setSecond('none');setthird('none')};
  const click2 = ()=>{setFirst('none');setSecond('block');setthird('none')};
  const click3 = ()=>{setFirst('none');setSecond('none');setthird('block')};
  // profile cart display
  const[dis ,setDisplay]=useState<string>('none');
  const[profilecart,setProfileCart]=useState<any[]>([]);
  let id = sessionStorage.getItem('status');
  useEffect(()=>{
    if (sessionStorage.length > 0) {
    setDisplay('block')
    LogUserinfo(id).then((res) => setProfileCart([res]))
    }
  },[profilecart.length])
  return (
    <div id='profile-cart' style={{display :`${dis}`}} className='txt-color'>
      <div id='titles'>
        <section><User width={'50px'} height={'50px'} color='white'/><span>{profilecart[0]?.name}</span></section>
        <section onClick={click1} >My-PostCode</section>
        <section onClick={click2}>Change-Address</section>
        <section onClick={click3}>Change-Password</section>
      </div>
        <section id='post-code' style={{display : first}}>
          <div id='post-con'></div>
          <p>YOUR POST CODE IS :</p>
          <p id='code'>1522TDV55D2C2BH5H5D5VVH2</p>
        </section>
        <section id='address-sec' style={{display: second}}>
          <div id='address-con'>
            <p>CURRENT-ADDRESS :</p>
            <p id='address'>{status}</p>
            <textarea ref={ref1} placeholder='New Address'></textarea>
            <button onClick={()=>{send(1)}} className='color1'  id='btn-address'>Submit</button>
          </div>
        </section>
        <section id='pass' style={{display: third}}>
          <div id='pass-container'>
            <p style={{color:txtcolor}}>{statusPass}</p>
            <input ref={ref2} type="text" id='new' maxLength={15} minLength={5} placeholder='New-Password'/>
            <button onClick={()=>{send(2)}} name='2' className='color1' id='btn-pass'>Submit</button>
          </div>
        </section>
      </div>
  )
}

export default ProfileCart
