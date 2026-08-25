import React from 'react'
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
const Layout = () => {
    return (
        <>
            <Header />
            <Hero />
            <section className="blog spad">
                <Outlet />
            </section>
            <Footer />
        </>
    )
}

export default Layout
