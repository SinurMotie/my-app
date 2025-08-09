import axios from 'axios';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react'
import * as yup from 'yup';
import '../assets/colors.css'
function Login() {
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
            break
          }
          else{
            console.log('no')
          }
        }
      },validationSchema: yup.object({
        EMAIL : yup.string().email('Invalid Email').required('Required'),
        PASS : yup.string().required('Required')
      }) 
    })
    
  return (
    <div id='login' className='txt-color'>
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
        <p>Sign-in</p>
      </form>
    </div>
  )
}

export default Login
