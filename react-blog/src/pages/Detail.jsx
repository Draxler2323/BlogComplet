import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Sidebar from '../components/Sidebar'

const Detail = () => {
    const { slug } = useParams()
    const [values, setValues] = useState({
        id: '',
        titre: '',
        image: '',
        contenu: ''
    })
    useEffect(() => {
        axios.get("http://localhost:8080/poste/" + slug)
            .then(res => {
                setValues(
                    {
                        ...values,

                        id: res.data[0].id,
                        titre: res.data[0].titre,
                        image: res.data[0].image,
                        contenu: res.data[0].contenu
                    }
                )
                console.log(res.data)
            })
            .catch(err => console.error(err))

    }, []);
    return (
        <>
         <section className="blog-details spad">
        <div className="container">
            <div className="row">
                <Sidebar/>
                 
                <div className="col-lg-8 col-md-7 order-md-1 order-1">
                    <div className="blog__details__text">
                        <img src={`http://localhost:8080/images/${values.image}`} alt=""/>
                        <p> { values.contenu}</p>
                    </div>
                    <div className="blog__details__content">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="blog__details__author">
                                    <div className="blog__details__author__pic">
                                        <img src="/src/assets/img/blog/details/details-author.jpg" alt=""/>
                                    </div>
                                    <div className="blog__details__author__text">
                                        <h6>Michael Scofield</h6>
                                        <span>Admin</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="blog__details__widget">
                                    <ul>
                                        <li><span>Categories:</span> Food</li>
                                        <li><span>Tags:</span> All, Trending, Cooking, Healthy Food, Life Style</li>
                                    </ul>
                                    <div className="blog__details__social">
                                        <a href="#"><i className="fa fa-facebook"></i></a>
                                        <a href="#"><i className="fa fa-twitter"></i></a>
                                        <a href="#"><i className="fa fa-google-plus"></i></a>
                                        <a href="#"><i className="fa fa-linkedin"></i></a>
                                        <a href="#"><i className="fa fa-envelope"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
        </>
    )
}

export default Detail
