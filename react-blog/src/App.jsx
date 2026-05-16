import { useState } from 'react'

import toast, { Toaster } from 'react-hot-toast';
import Footer from './components/Footer'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Dashbord from './admin/Dashbord';
import Detail from './pages/Detail';
import Category from './pages/Category';
import Header from './components/Header';
import Hero from './components/Hero';
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

function App() {


  return (
    <>
<Header/>
<Hero/>
      <section className="blog spad">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/:slug" element={<Detail/>} />
          <Route path="/recent/:id" element={<Detail/>} />
          <Route path="/cat/:id" element={<Category/>} />
          <Route>
            <Route path="/admin" element={<Dashbord/>}/>
          </Route>
        </Routes>
      </section>
      <Footer />
      <Toaster />
    </>
  )
}

export default App
