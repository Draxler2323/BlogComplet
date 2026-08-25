import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
const Category = () => { 
    const [data, setData] = useState([]) 
  
    const {slug}=useParams();
    useEffect(() => {
        axios.get(`http://localhost:8080/poste/postcategorie/${slug}`)
            .then(response => {
                setData(response.data)
                
                console.log(response.data)
            })
    },[])

    return (
        <>
        <div className="container">
            <div className="row">
        <Sidebar />
                <div className="col-lg-8 col-md-7">
                    <div className="row">
                    
                        {
                             data.map((poste, index) => (

                                 <div className="col-lg-6 col-md-6 col-sm-6"  key={index}>
                            <div className="blog__item">
                                <div className="blog__item__pic">
                                    <img   src={`http://localhost:8080/images/${poste.image}`}  style={{ width:'300px'}} alt=""/>
                                </div>
                                <div className="blog__item__text">
                                    <ul>
                                        <li><i className="fa fa-calendar-o"></i> May 4,2019</li>
                                        <li><i className="fa fa-comment-o"></i> 5</li>
                                    </ul>
                                    <h5>
                                        {/* <a href="#"></a> */}
                                        <Link to={`/${poste.id}`} >{poste.titre}</Link>
                                        </h5>
                                    <p>{poste.contenu} </p>
                                    <Link to={`/${poste.id}`} className="blog__btn">READ MORE <span className="arrow_right"></span></Link>
                                     
                                </div>
                            </div>
                        </div>
                        
                        
                     ))
                }
               
                      
                        <div className="col-lg-12">
                            <div className="product__pagination blog__pagination">
                                <a href="#">1</a>
                                <a href="#">2</a>
                                <a href="#">3</a>
                                <a href="#"><i className="fa fa-long-arrow-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                </div>
        </>
    )
}

export default Category
