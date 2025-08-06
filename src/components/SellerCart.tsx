import React from 'react'
import '../assets/cart.css'
function SellerCart({img} : any) {
  return (
    <div id='sellerCart' className='color2'>
        <img src={img} alt="" />
    </div>
  )
}

export default SellerCart
