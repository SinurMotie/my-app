import React from 'react'
import '../assets/cart.css'
function SellerCart({img , name , description} : any) {
  return (
    <div id='sellerCart' className='color2'>
        <div id='img-div'>
            <img src={img} alt="" />
        </div>
        <div id='seller-title'>
            <p id='name'>{name}</p><br/>
            <p id='des'>{description}</p>
        </div>
    </div>
  )
}

export default SellerCart
