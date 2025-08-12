import axios from 'axios';
import { useFormik } from 'formik'
import React, { useEffect, useState } from 'react'
import * as yup from 'yup';
import '../assets/profile.css'
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';
import { RootState } from '../Redux-store/ReduxStore';
import { useDispatch } from 'react-redux';
import { click, clickPayload } from '../slices/SliceDisplayOne';
function Sign() {
  const selector2 = useSelector((state:RootState)=> state.display.block);
  const dispatch = useDispatch();
  //user
  let [myuser,setMyUser] = useState<any>([]);
  const [users , setUsers] = useState<any[]>([]);
  let navi = useNavigate();
  useEffect(()=>{
    axios.get('/users').then((res) => setUsers(res.data)).catch((err) => console.log(err));
  },[users.length])
  const form =useFormik({
      initialValues:{
        name:"",
        email:"",
        password: "",
        confirmPass:"",
        order:[],
        address:"",
      },onSubmit:(values)=>{
        for (let index = 0; index < users.length ; index++) {
          if (users[index].name !== form.values.name && users[index].password !== form.values.password ) {
            axios.post('/users',values).then((i) => console.log(`'its ok' : ${i.status}`)).catch((err) => console.log(`'its not ok' : ${err.status}`))
            break
          }
       }
      },validationSchema: yup.object({
        name : yup.string().max(15 , 'most be 15 characters or less').required('Required'),
        email : yup.string().email('Invalid Email').required('Required'),
        password : yup.string().required('Required'),
        confirmPass : yup.string().oneOf([yup.ref('password')]).required('Required')
      })
    })
    const formclick = ()=>{
          for (let index = 0; index < users.length ; index++) {
              if (users[index].name !== form.values.name && users[index].password !== form.values.password ) {
                sessionStorage.setItem('status','sign-in')
                dispatch(clickPayload('none'))
                navi('/')
          }
    }}
  return (
    <div id='sign' className='txt-color' style={{display: sessionStorage.length > 0 ? 'none' : selector2}}>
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
        <button type='submit' onClick={formclick}>Sign-in</button>
        <p onClick={()=> dispatch(click())}>Login</p>  
        </form>
    </div>
  )
}

export default Sign
