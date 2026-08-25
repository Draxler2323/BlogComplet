import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '/public/carousel/styleCarousel.css';
const Carsoul = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const BASE_URL = "http://localhost:8080/images/"; // Your backend URL
    const [dataImage, setDataImage] = useState([])
    useEffect(() => {
        axios.get(`http://localhost:8080/poste/image`)
            .then(responses => {
                setDataImage(responses.data.data)
                console.log(responses.data.data)
            })
    }, [])
    return (
        <div>
            <div id="carousel" className="carousel slide carousel-fade" data-ride="carousel">
                <ol className="carousel-indicators">
                    <li data-target="#carousel" data-slide-to="0" className="active"></li>
                    <li data-target="#carousel" data-slide-to="1"></li>
                    <li data-target="#carousel" data-slide-to="2"></li>
                </ol>
                <div className="carousel-inner carousel-zoom">
                    {
                        dataImage?.map((items, index) => (
                            <div 
                            key={index}
                            // className="active item"
                            className={`${index === activeIndex ? 'active' : ''} item`}
                            >
                                <img className="img-responsive"  src={`${BASE_URL}${items.image}`} alt={`${items.titre}`}  />
                                <div className="carousel-caption">
                                    <h2>{`${items.titre}`}</h2>
                                    <p>Description</p>
                                </div>
                            </div>

                        ))
                    }

                </div>

                <a className="carousel-control left" href="#carousel" data-slide="prev">‹</a>
                <a className="carousel-control right" href="#carousel" data-slide="next">›</a>
            </div>
        </div>
    )
}

export default Carsoul
