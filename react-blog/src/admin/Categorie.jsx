
import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
 
export default function Categorie() {
const [data, setData] = useState([])
useEffect(() => {
    axios.get("http://localhost:8080/categorie")
     .then(response=>{
         setData(response.data)
         console.log(response.data)
     })
}, [])

    return (
         
            <div className="row justify-content-center mt-3">
                <div className="col-md-8  col-md-offset-2">
                    
                    <Link to="/admin/addcategorie" className="btn btn-primary">Creer une categorie</Link>
                    <br />
                    <table className="table table-bordered p-3">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Categorie</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data.map((cat,index)=>(
                                    <tr key={index}>
                                    <td>
                                        {cat.id}
                                    </td>
                                    <td>
                                    {cat.cat_nom}
                                    </td>
                                    <td>
                                        <Link className="btn btn-success">Edit</Link>
                                    </td>
                                </tr>
                                ))
                            }
                           
                        </tbody>

                    </table>
                </div>
            </div>
            
       
    )
}
