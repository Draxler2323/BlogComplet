import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast  from 'react-hot-toast';
const Newsletter = () => {
    const [formData, setFormData] = useState({
        email: '', 
    })
    const handelChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }
    // const navigate=useNavigate()
    const submithandle=(e)=>{
        e.preventDefault()
        axios.post("http://localhost:8080/newsletter/add",formData)
        .then(response=>{
            toast.success(response.data.message)
           
            console.log(response.data.message)
        })
         
        // navigate("/admin/listcat")
    }
    return (
        <div>
            <h6>Join Our Newsletter Now</h6>
                  <p>Get E-mail updates about our latest shop and special offers.</p>
                 <form>
                      <input 
                      type="text" 
                      placeholder="Enter your mail"
                      name="email"
                      value={formData.email}
                      onChange={handelChange}
                      
                      />
                      <button type="submit" onClick={submithandle} className="site-btn">Subscribe</button>
                  </form>
        </div>
    )
}

export default Newsletter
