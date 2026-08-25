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
import Homes from './admin/Homes';
import Categorie from './admin/Categorie';
import  'bootstrap/dist/css/bootstrap.min.css';
import Layout from './pages/Layout';
import LayoutAdmin from './admin/LayoutAdmin';
import Users from './admin/Users';
import CategorieAdd from './admin/CategorieAdd';
import PostsAdd from './admin/PostsAdd';
import Posts from './admin/Posts';
import LayoutAccount from './pages/LayoutAccount';
import Compte from './pages/Compte';
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

function App() {


  return (
    <>
{/* <Header/>
<Hero/> */}
      {/* <section className="blog spad"> */}
        <Routes>
          {/* //public */}
          <Route element={<Layout/>} >
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/:slug" element={<Detail/>} />
            <Route path="/recent/:slug" element={<Detail/>} />
            <Route path="/cat/:slug" element={<Category/>} />

          </Route>
          {/* //admin */}
          <Route element={<LayoutAdmin/>}>
            <Route path="/admin" element={<Dashbord/>}/>
            <Route path="/admin/dashboard" element={<Dashbord/>}/>
            <Route path="/admin/addcategorie" element={<CategorieAdd/>}/>
            <Route path="/admin/dashboard" element={<Dashbord/>}/>
            <Route path="/admin/addcategorie" element={<CategorieAdd/>}/>
            <Route path="/admin/categorie" element={<Categorie/>}/>
            <Route path="/admin/addposte" element={<PostsAdd/>}/>
            <Route path="/admin/posts" element={<Posts/>}/> 
            <Route path="/admin/users" element={<Users/>}/>
          </Route>
          <Route element={<LayoutAccount/>}>
          <Route path="/acct" element={<Compte/>}/>
          </Route>
        </Routes>
      {/* </section> */}
      {/* <Footer />
      <Toaster /> */}
    </>
  )
}

export default App
