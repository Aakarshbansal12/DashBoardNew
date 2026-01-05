import React from 'react'
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation();
  const [pathname, setActivePath] = useState(location.pathname);

  const handleActive = (path) => {
    setActivePath(path);
  };

  const isActive = (path) => {
    if (path === "/dashboard") {
      return (
        pathname === "/dashboard"
      )
    }
    if (path === "/userList") {
      return (
        pathname === "/userList" ||
        pathname.startsWith("/viewUser") ||
        pathname.startsWith("/updateUser")
      )
    }
    if (path === "/categoryList") {
      return (
        pathname === "/categoryList" ||
        pathname.startsWith("/viewCategory") ||
        pathname.startsWith("/addCategory") ||
        pathname.startsWith("/updateCategory")
      )
    }
    if (path === "/equipmentList") {
      return (
        pathname === "/equipmentList" ||
        pathname.startsWith("/addEquipment") ||
        pathname.startsWith("/viewEquipment") ||
        pathname.startsWith("/updateEquipment") 
      )
    }
    if (path === "/promoCodeList") {
      return (
        pathname === "/promoCodeList" ||
        pathname.startsWith("/updatePromo") ||
        pathname.startsWith("/addPromo")
      )
    }
    if (path === "/bookingList") {
      return (
        pathname === "/bookingList"||
        pathname.startsWith("/viewBooking")
      )
    }
    
    if (path === "/privacy") {
      return (
        pathname === "/privacy" 
      )
    }
    if (path === "/terms") {
      return (
        pathname === "/terms" 
      )
    }
    if (path === "/aboutUs") {
      return (
        pathname === "/aboutUs" 
      )
    }
    if (path === "/contactList") {
      return (
        pathname === "/contactList" ||
        pathname.startsWith("/viewContact")
      )
    }
    if (path === "/newsList") {
      return (
        pathname === "/newsList" ||
        pathname.startsWith("/viewNews") ||
        pathname.startsWith("/updateNews") ||
        pathname.startsWith("/addNews")
      )
    }
    if (path === "/faqList") {
      return (
        pathname === "/faqList" ||
        pathname.startsWith("/viewFaq") ||
        pathname.startsWith("/updateFaq") ||
        pathname.startsWith("/addFaq")
      )
    }
    if (path === "/ratingList") {
      return (
        pathname === "/ratingList" ||
        pathname.startsWith("/viewRating")
      )
    }
  }
  return (
    <>
      <aside className="sidenav navbar navbar-vertical navbar-expand-xs border-radius-lg fixed-start ms-2  bg-white my-2" id="sidenav-main">
        <div className="sidenav-header">
          <i className="fas fa-times p-3 cursor-pointer text-dark opacity-5 position-absolute end-0 top-0 d-none d-xl-none" aria-hidden="true" id="iconSidenav"></i>
          {/* <a className="navbar-brand px-4 py-3 m-0" href=" https://demos.creative-tim.com/material-dashboard/pages/dashboard " target="_blank"> */}
          <div className='className="navbar-brand px-4 py-3 m-0'>
            <img src="../assets/img/logo-ct-dark.png" className="navbar-brand-img" width="26" height="26" alt="main_logo" />
            <span className="ms-1 text-sm text-dark">EzrentUs</span>
            </div>
          {/* </a> */}
        </div>
        <hr className="horizontal dark mt-0 mb-2" />
        <div className="collapse navbar-collapse  w-auto " id="sidenav-collapse-main">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link
                onClick={() => handleActive('/dashboard')}
                className={`nav-link ${isActive('/dashboard') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/dashboard">
                <i className="material-symbols-rounded opacity-5">dashboard</i>
                <span className="nav-link-text ms-1">Dashboard</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/userList')}
                className={`nav-link ${isActive('/userList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/userList">
                <i className="material-symbols-rounded opacity-5">table_view</i>
                <span className="nav-link-text ms-1">User List</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/categoryList')}
                className={`nav-link ${isActive('/categoryList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/categoryList">
                <i className="material-symbols-rounded opacity-5">receipt_long</i>
                <span className="nav-link-text ms-1">Category</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/equipmentList')}
                className={`nav-link ${isActive('/equipmentList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/equipmentList">
                <i className="material-symbols-rounded opacity-5">view_in_ar</i>
                <span className="nav-link-text ms-1">Equipments</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/promoCodeList')}
                className={`nav-link ${isActive('/promoCodeList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/promoCodeList">
                <i className="material-symbols-rounded opacity-5">local_offer</i>
                <span className="nav-link-text ms-1">Promo code</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/bookingList')}
                className={`nav-link ${isActive('/bookingList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/bookingList">
                <i className="material-symbols-rounded opacity-5">event</i>
                <span className="nav-link-text ms-1">Booking</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/contactList')}
               className={`nav-link ${isActive('/contactList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
               to="/contactList">
                <i className="material-symbols-rounded opacity-5">call</i>
                <span className="nav-link-text ms-1">Contact Us</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/newsList')}
                className={`nav-link ${isActive('/newsList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/newsList">
                <i className="material-symbols-rounded opacity-5">newspaper</i>
                <span className="nav-link-text ms-1">News</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/ratingList')}
                className={`nav-link ${isActive('/ratingList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/ratingList">
                <i className="material-symbols-rounded opacity-5">star</i>
                <span className="nav-link-text ms-1">Ratings</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/faqList')}
                className={`nav-link ${isActive('/faqList') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/faqList">
                <i className="material-symbols-rounded opacity-5">help_center</i>
                <span className="nav-link-text ms-1">FAQ</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/privacy')}
                className={`nav-link ${isActive('/privacy') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/privacy">
                <i className="material-symbols-rounded opacity-5">lock</i>
                <span className="nav-link-text ms-1">Privacy & Policy</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/terms')}
                className={`nav-link ${isActive('/terms') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/terms">
                <i className="material-symbols-rounded opacity-5">gavel</i>
                <span className="nav-link-text ms-1">Terms And Conditions</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/aboutUs')}
                className={`nav-link ${isActive('/aboutUs') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/aboutUs">
                <i className="material-symbols-rounded opacity-5">info</i>
                <span className="nav-link-text ms-1">About Us</span>
              </Link>
            </li>
            
            {/*
            <li className="nav-item">
              <Link onClick={() => handleActive('/aboutUs')}
                className={`nav-link ${isActive('/aboutUs') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/aboutUs">
                <i className="material-symbols-rounded opacity-5">info</i>
                <span className="nav-link-text ms-1">About Us</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link onClick={() => handleActive('/termsConditions')}
                className={`nav-link ${isActive('/termsConditions') ? 'active bg-gradient-dark text-white' : 'text-dark'}`}
                to="/termsConditions">
                <i className="material-symbols-rounded opacity-5">gavel</i>
                <span className="nav-link-text ms-1">Terms And Conditions</span>
              </Link>
            </li> */}
            {/* <li className="nav-item mt-3">
              <h6 className="ps-4 ms-2 text-uppercase text-xs text-dark font-weight-bolder opacity-5">Account pages</h6>
            </li> */}
            {/* <Dropdown as="li" className="nav-item">
              <Dropdown.Toggle
                as="button"
                className="nav-link text-dark"
                id="dropdown-profile"
                style={{ background: 'none', border: 'none' }}
              >
                <i className="material-symbols-rounded opacity-5">person</i>
                <span className="nav-link-text ms-1">Profile</span>
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/adminProfile" onClick={() => handleActive('/adminProfile')}>
                  View Profile
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/adminPass" onClick={() => handleActive('/adminPass')}>
                  update Password
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/logOut" onClick={() => handleActive('/logOut')} >
                  Log Out
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown> */}


          </ul>
        </div>

      </aside>
    </>
  )
}

export default Sidebar
