// import axios from 'axios'
import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import {toast} from 'react-toastify'

const Contacts = () => {
  const [formData, setFormData]=useState({
    adresse:'',
    tel:'',
    email:''
  })
  const handlChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
//   const navigate=useNavigate()
  const submitHandler=(e)=>{
    e.preventDefault()
    // console.log(formData)
    try {
      
    axios.post("http://localhost:8080/contacts/addcont", formData)
      .then(response=>{
        //  alert(response.data.message) 
        toast.success("success! "+response.data.message)
        // navigate('/list-charge')
          console.log(response.data.message)
      }).catch(err=>{
        console.log(err)
        toast.info("erreur! "+err)
      })
    } catch (error) {
      toast.warning("erreur! "+error)
      console.log(error)
    }
 
  }
    
    return (
        <>
              <div className="row justify-content-center">
        <div className="col-md-5 card shadow p-4">
          <h1 className='text-center text-success'>Add contact</h1>
          <form>
          <div className="form-group">
            <label htmlFor="adresse">Adresse :</label>
            <input 
            type="text" 
            className="form-control"
            name="adresse"
            value={formData.adresse}
            onChange={handlChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="tel">Telephone :</label>
            <input 
            type="text" 
            className="form-control"
            name="tel"
            value={formData.tel}
            onChange={handlChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email :</label>
            <input 
            type="text" 
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handlChange}
            />
          </div>
          
          <div className="form-group">
            <button  onClick={submitHandler} className="btn btn-primary">save</button>
          </div>
          </form>
        </div>
      </div>
       
        </>
    )
}

export default Contacts
