import React from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Item from '../components/Item'
import Sidebar from '../components/Sidebar'

const Home = () => {
    return (
        <>
        {/* <Header/>
        <Hero/> */}
        {/* <section className="blog spad"> */}

        <Breadcrumb/>
        <div className="container">
            <div className="row">

                <Sidebar />
                <Item />
            </div>
        </div>
        {/* </section> */}
        {/* <Footer/> */}
        
     
     </>
    )
}

export default Home
