import axios from 'axios';
import { useFormik } from 'formik'
import React from 'react'
import * as yup from 'yup';
import '../assets/profile.css'
function Sign() {
    const form =useFormik({
      initialValues:{
        name:"",
        email:"",
        password: "",
        confirmPass:"",
        order:[],
        address:""
      },onSubmit:(values)=>{
        axios.post('/users',values,).then((i) => console.log(i.status)).catch((err) => console.log(err))
      },validationSchema: yup.object({
        name : yup.string().max(15 , 'most be 15 characters or less').required('Required'),
        email : yup.string().email('Invalid Email').required('Required'),
        password : yup.string().required('Required'),
        confirmPass : yup.string().oneOf([yup.ref('password')]).required('Required')
      })
    })
  return (
    <div id='sign' className='txt-color' style={{display:'none'}}>
        <h1>Sign-in</h1>
        <form onSubmit={form.handleSubmit}>
        <input 
          type='name' 
          id='name'
          name='name' 
          onChange={form.handleChange} 
          value={form.values.name} 
          onBlur={form.handleBlur} 
          placeholder='Name' />
        {form.touched.name && form.errors.name ? <p className='errors'>{form.errors.name}</p> : null}
        <input 
          type='email' 
          id='email'
          name='email' 
          onChange={form.handleChange} 
          value={form.values.email} 
          onBlur={form.handleBlur} 
          placeholder='Email'/>
         {form.touched.email && form.errors.email ? <p className='errors'>{form.errors.email}</p> : null}
        <input 
          type='password' 
          id='password'
          name='password' 
          onChange={form.handleChange} 
          value={form.values.password} 
          onBlur={form.handleBlur} 
          placeholder='Password' />
        {form.touched.password && form.errors.password ? <p className='errors'>{form.errors.password}</p> : null}
        <input 
          type='password' 
          id='confirmPass'
          name='confirmPass' 
          onChange={form.handleChange} 
          value={form.values.confirmPass} 
          onBlur={form.handleBlur} 
          placeholder='Confirm-Password' />
        {form.touched.confirmPass && form.errors.confirmPass ? <p className='errors'>must be a match with password</p> : null}
        <button type='submit'>Sign-in</button>
        <p>Login</p>  
        </form>
    </div>
  )
}

export default Sign
