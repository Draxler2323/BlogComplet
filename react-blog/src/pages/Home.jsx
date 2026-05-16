import React from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Footer from '../components/Footer'
import Item from '../components/Item'
import Sidebar from '../components/Sidebar'

const Home = () => {
    return (
        <>
        <Breadcrumb/>
        <div className="container">
            <div className="row">

                <Sidebar />
                <Item />
            </div>
        </div>
        
     
     </>
    )
}

export default Home
