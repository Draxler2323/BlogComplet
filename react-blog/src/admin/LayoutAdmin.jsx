import React, { useState } from 'react';
// import HeaderAdmin from '../../components/admin/HeaderAdmin'
// import FooterAdmin from '../../components/admin/FooterAdmin'
import { Outlet } from 'react-router-dom'
import '/public/DashboardLayout.css'; // Include your custom layout CSS here
import 'bootstrap/dist/css/bootstrap.min.css'
import Sidebar from './Sidebar';
import AdminHeader from './AdminHeader';
// import '/public/admin/css/adminStyle.css'
function LayoutAdmin() {


    return (
        <>

            <div id="navbar-wrapper">
                <AdminHeader/>
                <div id="wrapper">
                    <Sidebar/>
                    <main id="page-content-wrapper" role="main">
                        <div className="container">

                    <Outlet />
                        </div>
                    </main>
                </div>
            </div>

        </>
    )
}

export default LayoutAdmin
