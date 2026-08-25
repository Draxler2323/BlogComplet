import React, { useState } from 'react';

import '/public/DashboardLayout.css'; // Include your custom layout CSS here

import 'bootstrap/dist/js/bootstrap.min.js';
const AdminHeader = () => {
// State for mobile navbar toggle
const [isNavbarCollapsed, setIsNavbarCollapsed] = useState(true);
  
// State for language and profile dropdowns
const [activeDropdown, setActiveDropdown] = useState(null);

// State for sidebar accordion menus
const [openSubmenu, setOpenSubmenu] = useState(null);

const toggleDropdown = (dropdownName) => {
  setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
};

const toggleSubmenu = (submenuName) => {
  setOpenSubmenu(openSubmenu === submenuName ? null : submenuName);
};

return (
 
  <div>
    <header>
      <nav className="navbar navbar-default navbar-fixed-top" role="navigation">
        <div className="container-fluid">
          <div className="navbar-header">
            <button 
              type="button" 
              className="navbar-toggle"
              onClick={() => setIsNavbarCollapsed(!isNavbarCollapsed)}
            >
              <span className="sr-only">Toggle navigation</span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>
            <a className="navbar-brand" href="#home">Sidebar Template</a>
          </div>

          <div className={`collapse navbar-collapse ${!isNavbarCollapsed ? 'in' : ''}`}>
            

            <ul className="nav navbar-nav navbar-right">
  

              {/* User Profile Dropdown */}
              <li className={`dropdown ${activeDropdown === 'profile' ? 'open' : ''}`}>
                <a 
                  id="user-profile" 
                  href="#profile" 
                  className="dropdown-toggle"
                  onClick={() => toggleDropdown('profile')}
                  >
                  <img src="https://picsum.photos/100" className="img-responsive img-thumbnail img-circle" alt="User avatar" style={{ display: 'inline-block', width: '25px', height: '25px', marginRight: '5px' }} /> 
                  Username
                </a>
                <ul className="dropdown-menu dropdown-block" role="menu">
                  <li><a href="#profile-edit">Profile edition</a></li>
                  <li><a href="#admin">Admin</a></li>
                  <li className="divider"></li>
                  <li><a href="#logout">Logout</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
 </div>
              
);
};

export default AdminHeader
