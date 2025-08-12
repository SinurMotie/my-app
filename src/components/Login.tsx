import axios from 'axios';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react'
import * as yup from 'yup';
import '../assets/colors.css'
import { useSelector } from 'react-redux';
import { RootState } from '../Redux-store/ReduxStore';
import { useDispatch } from 'react-redux';
import { click, clickPayload } from '../slices/SliceDisplayOne';
import { useNavigate } from 'react-router';
import { emailCode, passCode } from '../slices/SliceLogin';
function Login() {
  const selector1 = useSelector((state:RootState)=> state.display.none);
  const dispatch = useDispatch();
  let navi = useNavigate();
  // users
  const[users,setUsers]=useState<any>([]);
  useEffect(()=>{
    axios.get('/users').then((res)=> setUsers(res.data)).catch((err)=>console.log(err))
    },[users.length])
  const formik =useFormik({
      initialValues:{
        EMAIL:"",
        PASS: "",
      },onSubmit:(values)=>{
        for (let index = 0; index < users.length ; index++) {
          if (users[index].email === formik.values.EMAIL && users[index].password == formik.values.PASS) {
            axios.patch('/login/a52e',values).then((res)=> console.log(res.status)).catch((err)=>console.log(err.status))
          }
        }
      },
      validationSchema: yup.object({
        EMAIL : yup.string().email('Invalid Email').required('Required'),
        PASS : yup.string().required('Required')
      }) 
    }) 
    //my user
    const formclick =()=>{
      setTimeout(()=>{
          for (let index = 0; index < users.length ; index++) {
          if (users[index].email === formik.values.EMAIL && users[index].password == formik.values.PASS) {
            dispatch(clickPayload('none'))
            sessionStorage.setItem('status','login')
            navi('/')
          }else{console.log('not ok')}
      }
      },200)
    }
  return (
    <div id='login' className='txt-color' style={{display: selector1}}>
      <h1>Login</h1>
      <form onSubmit={formik.handleSubmit}>
        <input 
          type='EMAIL' 
          id='EMAIL'
          name='EMAIL' 
          onChange={formik.handleChange} 
          value={formik.values.EMAIL} 
          onBlur={formik.handleBlur} 
          placeholder='Email'/>
         {formik.touched.EMAIL && formik.errors.EMAIL ? <span style={{color:'white'}} className='errors'>{formik.errors.EMAIL}</span> : null}
        <input 
          type='PASS' 
          id='PASS'
          name='PASS' 
          onChange={formik.handleChange} 
          value={formik.values.PASS} 
          onBlur={formik.handleBlur} 
          placeholder='Password' />
        {formik.touched.PASS && formik.errors.PASS ? <span style={{color:'white'}} className='errors'>{formik.errors.PASS}</span> : null}
        <button type='submit' className='color1' onClick={formclick}>Login</button>
        <p onClick={()=> dispatch(click())}>Sign-in</p>
      </form>
    </div>
  )
}

export default Login
