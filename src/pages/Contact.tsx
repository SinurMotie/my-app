import React from 'react'
import '../assets/contact.css'
import { useFormik } from 'formik'
import axios from 'axios'
import * as yup from 'yup'
function Contact() {
  const formik =useFormik({
    initialValues:{
      Name:"",
      Email:"",
      Number: "",
      Message:"",
    },onSubmit:(values)=>{
      axios.post('/comments',values).then((i) => console.log('succses')).catch((err) => console.log(err));
    },validationSchema: yup.object({
      Name : yup.string().max(15 , 'most be 15 characters or less').min(5 , 'most be 5 characters or more').required('Required'),
      Email : yup.string().email('Invalid Email').required('Required'),
      Number : yup.string().min(11 , 'most be 11 characters').required('Required'),
      Message : yup.string().min(5 , 'most be 5 characters or more').required('Required')
    })
  })
  return (
    <div id='contact-page' className='color1'>
      <section id='contact-sec' className='color2'>
        <form onSubmit={formik.handleSubmit}>
          <input 
          type='Name' 
          id='Name' 
          name='Name'
          onChange={formik.handleChange} 
          value={formik.values.Name} 
          onBlur={formik.handleBlur} 
          placeholder='Name'
          />
          {formik.touched.Name && formik.errors.Name ? <p style={{marginLeft:'20px',color:'white'}}>{formik.errors.Name}</p> : null}
          <input 
          type='Email' 
          id='Email'
          name='Email' 
          onChange={formik.handleChange} 
          value={formik.values.Email} 
          onBlur={formik.handleBlur} 
          placeholder='Email'/>
          {formik.touched.Email && formik.errors.Email ? <p style={{marginLeft:'20px',color:'white'}}>{formik.errors.Email}</p> : null}
          <input 
          type='Number' 
          id='Number' 
          name='Number'
          onChange={formik.handleChange} 
          value={formik.values.Number} 
          onBlur={formik.handleBlur} 
          placeholder='Number'/>
          {formik.touched.Number && formik.errors.Number ? <p style={{marginLeft:'20px',color:'white'}}>{formik.errors.Number}</p> : null}
          <textarea 
          id='Message'
          name='Message' 
          onChange={formik.handleChange} 
          value={formik.values.Message} 
          onBlur={formik.handleBlur} 
          placeholder='Message'/>
          {formik.touched.Message && formik.errors.Message ? <p style={{marginLeft:'20px',color:'white'}}>{formik.errors.Message}</p> : null}
          <button type='submit' className='txt-color'>SEND</button>
        </form>
        <div></div>
      </section>
    </div>
  )
}

export default Contact
