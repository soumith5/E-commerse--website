import React from 'react'
import { useParams} from 'react-router-dom'
import { menData } from '../stores/data/men'
import Navbar from "../stores/components/Navbar";
import './MenswearSingle.css';
import { useCart } from '../stores/context/CartContext';

const MenswearSingle = () => {
 const {id}=useParams()
 const{cartItems, addToCart, removeFromCart} =useCart()
 const product=menData.find((item)=>item.id===id)
  if (!product) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "100px", textAlign: "center" }}>
          <h2>Product Loading or Not Found...</h2>
        </div>
      </>
    );
  }
   return (
    <>
      <Navbar />
      <div className="men-page">
        <div className="men-img">
          <img src={product.image} alt="" />
        </div>
        <div className="men-details">
          <div className="men-des">
            <p>{product.description}</p>
          </div>
          <h4 className="men-store">visit the store</h4>
          <div className="men-rating">
            <span className="rating-box">
              {product.rating}
              <span className="men-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="men-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="men-price-section">
            <div className="men-main-price-section">
              <span className="men-discount">{product.discount}</span>
              <span className="men-rupee">₹</span>
              <span className="men-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="men-mrp">₹{product.mrp}</span>
          </div>
          <div className="men-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="men-emi-link">EMI options</span>
            </div>
          </div>
          <div className="men-offers-Container">
            <div className="men-offers-header">
              <span className="men-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="men-offer-cards">
              <div className="men-card1">
                <h4 className="men-card1-header">Cashback</h4>
                <p>Upto ₹133.00</p>
                <p>cashback as Amazon</p>
                <p className="men-card1-p">pay balance when...</p>
                <div className="men-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="men-card3">
                <h4 className="men-card3-header">Bank Offer</h4>
                <p>Upto ₹100.00 </p>
                <p>discount on select</p>
                <p className="men-card3-p"> credit cards...</p>
                <div className="men-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="men-button">
            <button  onClick={()=> addToCart(product)} className="men-button1"> Add to cart</button>
            <button className="men-button2"> Buy Now</button>
          </div>
          <div className="men-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, index) => {
                  return (
                    <li key={index} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="men-ends">
            <span className="men-end1">› </span>
            <span className="men-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenswearSingle