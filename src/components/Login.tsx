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
function Login() {
  const selector1 = useSelector((state:RootState)=> state.display.none);
  const dispatch = useDispatch();
  let navi = useNavigate();
  // user
  const[users,setUsers]=useState<any>([]);
  let myuser ;
  useEffect(()=>{
    axios.get('/users').then((i) => setUsers(i.data)).catch((err) => console.log(err)); 
  },[users.length])
  const formik =useFormik({
      initialValues:{
        EMAIL:"",
        PASS: "",
      },onSubmit:()=>{
        for (let index = 0; index < users.length ; index++) {
          if (users[index].email === formik.values.EMAIL && users[index].password == formik.values.PASS) {
            myuser = users[index];
            navi('/')
            dispatch(clickPayload('none'))
            break
          }
        }
      },validationSchema: yup.object({
        EMAIL : yup.string().email('Invalid Email').required('Required'),
        PASS : yup.string().required('Required')
      }) 
    })
    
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
        <button type='submit' className='color1'>Login</button>
        <p onClick={()=> dispatch(click())}>Sign-in</p>
      </form>
    </div>
  )
}

export default Login
