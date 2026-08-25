import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {Link } from 'react-router-dom';
import Paginate from  '../pages/Paginate'
const Item = () => {
    const [data, setData] = useState([]) 
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    useEffect(() => {
        axios.get(`http://localhost:8080/poste?page=${page}&limit=4`)
            .then(response => {
                setData(response.data.data)
                setTotalPage(response.data.totalPages)
                // console.log(response.data)
            })
    }, [page])
    return (
        <>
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
                                        <Link to={`/${poste.slug}`} >{poste.titre}</Link>
                                        </h5>
                                    <p>{poste.contenu.slice(0,100) + "..."} </p>
                                    <Link to={`/${poste.slug}`} className="blog__btn">READ MORE <span className="arrow_right"></span></Link>
                                     
                                </div>
                            </div>
                        </div>
                        
                        
                     ))
                }
               
                      
                        <div className="col-lg-12">
                            {/* <div className="product__pagination blog__pagination"> */}
                            <Paginate 
                        currentPage={page}
                        totalPages={totalPage}
                        onPageChange={(newPage)=>setPage(newPage)}
                        />
                                {/* <a href="#">1</a>
                                <a href="#">2</a>
                                <a href="#">3</a>
                                <a href="#"><i className="fa fa-long-arrow-right"></i></a> */}
                            {/* </div> */}
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Item
