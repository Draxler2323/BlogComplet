import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Carsoul from './Carsoul';
// import '../assets/css/Carousel.css';
// import OwlCarousel from 'react-owl-carousel';
// import Features from './Features';
// import '/public/carousel/styleCarousel.css';
const Breadcrumb = () => {
  // const [activeIndex, setActiveIndex] = useState(0); 
  // const BASE_URL = "http://localhost:8080/images/"; // Your backend URL
  // const [dataImage, setDataImage] = useState([])
  // useEffect(() => {
  //   axios.get(`http://localhost:8080/poste/image`)
  //     .then(responses => {
  //       setDataImage(responses.data.data)
  //       console.log(responses.data.data)
  //     })
  // }, [])
  return (

    <>
      <section className="breadcrumb-section set-bg" style={{ background: 'black', marginBottom: '3px' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb__text"> 
                  <Carsoul/>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Breadcrumb
