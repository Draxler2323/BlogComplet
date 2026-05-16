import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Newsletter from './Newsletter'

const Footer = () => {
    const [data, setData] = useState([]) 
    useEffect(() => {
        axios.get(`http://localhost:8080/contact`)
            .then(response => {
                setData(response.data.data[0])
                
                console.log(response.data)
            })
    },[])
    return (
        <>
             <footer className="footer spad">
  <div className="container">
      <div className="row">
          <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="footer__about">
                  <div className="footer__about__logo">
                      <a href="./index.html"><img style={{width:'120px'}} src={`http://localhost:8080/images/${data.image}`}  alt=""/></a>
                  </div>
                  <ul>
                      <li>Address:{data.adresse}</li>
                      <li>Phone: {data.telephone}</li>
                      <li>Email: {data.email}</li>
                  </ul>
              </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-6 offset-lg-1">
              <div className="footer__widget">
                  {/* <h6>Useful Links</h6> */}
                  <ul>
                      <li><a href="#">About Us</a></li> 
                      <li><a href="#">Contact</a></li>  
                  </ul>
              </div>
          </div>
          <div className="col-lg-4 col-md-12">
              <div className="footer__widget">
                  
                  <Newsletter/>
                  <div className="footer__widget__social">
                      <a href="#"><i className="fa fa-facebook"></i></a>
                      <a href="#"><i className="fa fa-instagram"></i></a>
                      <a href="#"><i className="fa fa-twitter"></i></a>
                      <a href="#"><i className="fa fa-pinterest"></i></a>
                  </div>
              </div>
          </div>
      </div>
      <div className="row">
          <div className="col-lg-12">
              <div className="footer__copyright">
                  <div className="footer__copyright__text"><p>
                      {/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
Copyright &copy;<script>document.write(new Date().getFullYear());</script> All rights reserved <i className="fa fa-heart" aria-hidden="true"></i> AZED Pro
{/* <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. --> */}
</p></div>
                  {/* <div className="footer__copyright__payment"><img src="/src/assets/img/payment-item.png" alt=""/></div> */}
              </div>
          </div>
      </div>
  </div>
</footer>
        </>
    )
}

export default Footer
