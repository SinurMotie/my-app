import React from 'react'
import '../assets/profile.css'
import { User } from 'lucide-react'
function ProfileCart() {
  return (
    <div id='profile-cart' style={{display :'none'}} className='txt-color'>
      <div id='titles'>
        <section><User width={'50px'} height={'50px'} color='white'/><span>Mohammad-motie</span></section>
        <section>My-PostCode</section>
        <section>Change-Address</section>
        <section>Change-Password</section>
      </div>
      <div id='status'>
        <section id='post-code' className='display'>
          <p>YOUR POST CODE IS :</p>
          <p id='code'>1522TDV55D2C2BH5H5D5VVH2</p>
        </section>
        <section id='address-sec' className='display'>
          <p>CURRENT-ADDRESS :</p>
          <p id='address'>london-wwwwww steert - number 10</p>
          <textarea placeholder='New Address'></textarea>
          <button className='color1'>Submit</button>
        </section>
        <section id='password'>
          <p></p>
          <div></div>
          <input type="text" id='current' placeholder='Current-Password'/>
          <input type="text" id='new' placeholder='New-Password'/>
          <button className='color1'>Submit</button>
        </section>
      </div>
    </div>
  )
}

export default ProfileCart
