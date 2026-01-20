import React from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCartShopping,
  faCircleUser,
  faHome,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";


const Navbar = () => {
   const{cartItems}=useCart();
  return (
    <>
      <div className="navSection">
        <div className="title">
          <h2>E-Mart</h2>
        </div>
        <div className="search">
          <input type="text" placeholder="search..." />
          <FaSearch className="searchIcon" />
        </div>
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active-orange" : "nav-link"}>
           <div className="user-home">
            <FontAwesomeIcon icon={faHome} className="nav-icon" />
            <div className="user-text1">Home</div>
          </div> 
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active-orange" : "nav-link"} >
        <div className="user-cart">
          <div className="user-cart-number">
               <FontAwesomeIcon icon={faCartShopping} className="nav-icon" />
               {cartItems.length>0 && (
                <span className="user-cart-badge">{cartItems.length}</span>
               )}
          </div>
            <div className="user-text2">Cart</div>
          </div>
        </NavLink>        
          <div className="user-categories">
            <FontAwesomeIcon icon={faBars} className="nav-icon" />
            <div className="user-text3">Categories</div>
          </div>
          <div className="user-account">
            <FontAwesomeIcon icon={faCircleUser} className="nav-icon" />
            <div className="user-text4">Account</div>
          </div>
        </div>

      {/* Inside your Navbar.jsx, under the navSection div */}
      <div className="categories">
        <ul>
          <Link to="/mobiles">
            <li>Mobiles</li>
          </Link>
          <Link to="/menswear">
            <li>Mens Wear</li>
          </Link>
          <Link to="/speakers">
            <li>Speakers</li>
          </Link>
          <Link to="/watches">
            <li>Watches</li>
          </Link>
          <Link to="/computers">
            <li>Laptops</li>
          </Link>
          <Link to="/fridge">
            <li>Refrigerators</li>
          </Link>
          <Link to="/kitchen">
            <li>Kitchen</li>
          </Link>
          <Link to="/ac">
            <li>A/C</li>
          </Link>
          <Link to="/tv">
            <li>TVs</li>
          </Link>
          <Link to="/womanswear">
            <li>Womens Wear</li>
          </Link>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
