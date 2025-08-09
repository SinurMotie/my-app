import React from 'react'
import '../assets/profile.css'
import Login from '../components/Login'
import ProfileCart from '../components/ProfileCart'
import Sign from '../components/Sign'
function Profile() {
  return (
    <div id='profile' className='color1'>
      <div id='profile-status' className='color2'>
        <Sign></Sign>
        <Login></Login>
        <ProfileCart></ProfileCart>
      </div>
    </div>
  )
}

export default Profile
