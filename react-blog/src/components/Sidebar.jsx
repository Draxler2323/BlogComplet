import axios from 'axios'
import React, { useEffect, useState } from 'react'
import moment from 'moment';
import { Link, useNavigate, useParams } from 'react-router-dom'

const Sidebar = () => {
    const [data, setData] = useState([]) 

    const [row, setRow] = useState([]) 

    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const {id}=useParams();
    const navigate = useNavigate();

    const handleButtonClick = (catid) => {
      // Navigates to /user/123
      navigate(`/cat/${catid}`);
    };
    useEffect(() => {
        axios.get(`http://localhost:8080/categorie`)
            .then(response => {
                setData(response.data)
                
                // console.log(response.data)
            })
 
        axios.get(`http://localhost:8080/poste/recentposte`)
            .then(resp=> {
                setRow(resp.data.row)
                
                // console.log(resp.data.row)
            })
    },[row,data])

    return (
        <>
         <div className="col-lg-4 col-md-5">
                    <div className="blog__sidebar">
                        <div className="blog__sidebar__search">
                            <form action="#">
                                <input type="text" placeholder="Search..."/>
                                <button type="submit"><span className="icon_search"></span></button>
                            </form>
                        </div>
                        <div className="blog__sidebar__item">
                            <h4>Categories</h4>
                            <ul>
                                {
                                    data.map((cat, index) => (

                                        <li key={index}>
                                             
                                            <Link  onClick={() => {window.location.href=`/cat/${cat.slug}`}}>{cat.cat_nom} </Link>
                                            
                                            </li>

                                    ))
                                }
                                
                            </ul>
                        </div>
                        <div className="blog__sidebar__item">
                            <h4>Recent Post</h4>
                            <div className="blog__sidebar__recent">

                            {
                                     row?.map((item, index) => (
                                         <Link  key={index} 
                                         onClick={() => {window.location.href=`/recent/${item.slug}`}}   className="blog__sidebar__recent__item">
                                    <div className="blog__sidebar__recent__item__pic">
                                        <img style={{ width:'80px'}} src={`http://localhost:8080/images/${item.image}`} alt=""/>
                                    </div>
                                    <div className="blog__sidebar__recent__item__text">
                                        <h6>{item.titre}<br /> {
                                         
                                        item.contenu.slice(0,43) + "..."
                                        }</h6>
                                        {/* <span>MAR 05, 2019</span> */}
                                        <span>{moment(item.date_poste).format('MMMM DD,YYYY')}</span>
                                    </div> 
                                         </Link>

                                        
                                    ))
                                }
                                
                                
                            </div>
                        </div>
                         
                    </div>
                </div>
        </>
            )
}

            export default Sidebar
