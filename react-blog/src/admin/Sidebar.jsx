import React, { useState } from 'react'

const Sidebar = () => {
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
            <div id="sidebar-wrapper">
        <aside id="sidebar">
          <ul id="sidemenu" className="sidebar-nav">
            <li>
              <a href="#home">
                <span className="sidebar-icon"><i className="fa fa-dashboard"></i></span>
                <span className="sidebar-title">Dashboard</span>
              </a>
            </li>

            {/* Management Submenu */}
            <li className={openSubmenu === 'users' ? 'active' : ''}>
              <a 
                className={`accordion-toggle toggle-switch ${openSubmenu !== 'users' ? 'collapsed' : ''}`}
                href="#users"
                onClick={() => toggleSubmenu('users')}
              >
                <span className="sidebar-icon"><i className="fa fa-users"></i></span>
                <span className="sidebar-title">Users</span>
                <b className="caret"></b>
              </a>
              <ul className={`panel-collapse panel-switch navigation-submenu ${openSubmenu === 'users' ? 'in' : 'collapse'}`}>
                <li><a href="/admin/users"><i className="fa fa-caret-right"></i>Users</a></li>
                <li><a href="#roles"><i className="fa fa-caret-right"></i>Roles</a></li>
              </ul>
            </li>

            {/* Blog Submenu */}
            <li className={openSubmenu === 'blog' ? 'active' : ''}>
              <a 
                className={`accordion-toggle toggle-switch ${openSubmenu !== 'blog' ? 'collapsed' : ''}`}
                href="#blog"
                onClick={() => toggleSubmenu('blog')}
              >
                <span className="sidebar-icon"><i className="fa fa-newspaper-o"></i></span>
                <span className="sidebar-title">Blog</span>
                <b className="caret"></b>
              </a>
              <ul className={`panel-collapse panel-switch navigation-submenu ${openSubmenu === 'blog' ? 'in' : 'collapse'}`}>
                <li><a href="/admin/addposte"><i className="fa fa-caret-right"></i>Add Poste</a></li>
                <li><a href="/admin/posts"><i className="fa fa-caret-right"></i>Posts</a></li>
                <li><a href="#comments"><i className="fa fa-caret-right"></i>Comments</a></li>
              </ul>
            </li>
            <li className={openSubmenu === 'category' ? 'active' : ''}>
              <a 
                className={`accordion-toggle toggle-switch ${openSubmenu !== 'category' ? 'collapsed' : ''}`}
                href="#category"
                onClick={() => toggleSubmenu('category')}
              >
                <span className="sidebar-icon"><i className="fa fa-newspaper-o"></i></span>
                <span className="sidebar-title">Category</span>
                <b className="caret"></b>
              </a>
              <ul className={`panel-collapse panel-switch navigation-submenu ${openSubmenu === 'category' ? 'in' : 'collapse'}`}>
                <li><a href="/admin/addcategorie"><i className="fa fa-caret-right"></i>Add Categories</a></li>
                <li><a href="/admin/categorie"><i className="fa fa-caret-right"></i>Categorie</a></li>
                <li><a href="#comments"><i className="fa fa-caret-right"></i>Comments</a></li>
              </ul>
            </li>
            <li>
              <a href="#data">
                <span className="sidebar-icon"><i className="fa fa-database"></i></span>
                <span className="sidebar-title">Data</span>
              </a>
            </li>
            {/* <li>
              <a href="#console">
                <span className="sidebar-icon"><i className="fa fa-file"></i></span>
                <span className="sidebar-title">Rapports</span>
              </a>
            </li> */}
          </ul>
        </aside>
      </div>
        </div>
    )
}

export default Sidebar
