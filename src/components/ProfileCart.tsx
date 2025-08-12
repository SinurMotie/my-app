import React, { useEffect, useState } from 'react'
import '../assets/profile.css'
import { User } from 'lucide-react'
function ProfileCart() {
  const[dis ,setDisplay]=useState<string>('none')
  useEffect(()=>{
    if (sessionStorage.length > 0) {
    setDisplay('block')
    }
  },[])
  return (
    <div id='profile-cart' style={{display :`${dis}`}} className='txt-color'>
      <div id='titles'>
        <section><User width={'50px'} height={'50px'} color='white'/><span>Mohammad-motie</span></section>
        <section>My-PostCode</section>
        <section>Change-Address</section>
        <section>Change-Password</section>
      </div>
        <section id='post-code'>
          <div id='post-con'></div>
          <p>YOUR POST CODE IS :</p>
          <p id='code'>1522TDV55D2C2BH5H5D5VVH2</p>
        </section>
        <section id='address-sec' className='display'>
          <div id='address-con'>
            <p>CURRENT-ADDRESS :</p>
            <p id='address'>london-wwwwww steert - number 10</p>
            <textarea placeholder='New Address'></textarea>
            <button className='color1'  id='btn-address'>Submit</button>
          </div>
        </section>
        <section id='pass' className='display'>
          <div id='pass-container'>
            <input type="text" id='current' placeholder='Current-Password'/>
            <input type="text" id='new' placeholder='New-Password'/>
            <button className='color1' id='btn-pass'>Submit</button>
          </div>
        </section>
      </div>
  )
}

export default ProfileCart
