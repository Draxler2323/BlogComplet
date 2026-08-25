import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const CategorieAdd = () => {
    const [formData, setFormData] = useState({
        catnom: '', 
    })
    const handelChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }
    const navigate=useNavigate()
    const submithandle=(e)=>{
        e.preventDefault()
        axios.post("http://localhost:8080/categorie/add",formData)
        .then(response=>{
           alert(response.data.message)
            console.log(response.data.message)
        })
         
        navigate("/admin/categorie")
    }
    
    return (
        <div className="col-md-4 col-md-offset-4">


            
            <div className="card" style={{width:"18rem;"}}>
                <div className="card-header">
<h3>Add Categorie</h3>
                </div>
                <div className="card-body">
                 <form>
                <div class="form-group">
                    <label for="catnom">Categorie Nom</label>
                    <input   type="text" 
                                className="form-control"
                                name="catnom"
                               value={formData.catnom}
                               onChange={handelChange}
                                class="form-control"    placeholder="Entrez la categorie" />
                    
                    {/* <small id="emailHelp" class="form-text text-muted">We'll never share your email with anyone else.</small> */}
                </div>
                
                <button type="submit" onClick={submithandle} class="btn btn-primary">Submit</button>
            </form>   
                </div>
            </div>
            
        </div>
    )
}

export default CategorieAdd
