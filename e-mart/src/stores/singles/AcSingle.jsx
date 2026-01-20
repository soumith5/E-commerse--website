import React from 'react'
import { acData } from '../stores/data/proData'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './AcSingle.css';
import { useCart } from '../stores/context/CartContext';

const AcSingle = () => {
   const {id}=useParams()
   const {cartItems, addToCart, removeFromCart}=useCart()
   const product=acData.find((item)=>item.id===id)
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
      <div className="ac-page">
        <div className="ac-img">
          <img src={product.image} alt="" />
        </div>
        <div className="ac-details">
          <div className="ac-des">
            <p>{product.description}</p>
          </div>
          <h4 className="ac-store">visit the store</h4>
          <div className="ac-rating">
            <span className="rating-box">
              {product.rating}
              <span className="ac-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="ac-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="ac-price-section">
            <div className="ac-main-price-section">
              <span className="ac-discount">{product.discount}</span>
              <span className="ac-rupee">₹</span>
              <span className="ac-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="ac-mrp">₹{product.mrp}</span>
          </div>
          <div className="ac-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="ac-emi-link">EMI options</span>
            </div>
          </div>
          <div className="ac-offers-Container">
            <div className="ac-offers-header">
              <span className="ac-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="ac-offer-cards">
              <div className="ac-card1">
                <h4 className="ac-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="ac-card1-p">pay balance when...</p>
                <div className="ac-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="ac-card2">
                <h4 className="ac-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="ac-card2-p">select credit cards...</p>
                <div className="ac-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="ac-card3">
                <h4 className="ac-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="ac-card3-p"> credit cards...</p>
                <div className="ac-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="ac-button">
            <button  onClick={()=>addToCart(product)}className="ac-button1"> Add to cart</button>
            <button className="ac-button2"> Buy Now</button>
          </div>
          <div className="ac-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, acex) => {
                  return (
                    <li key={acex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="ac-ends">
            <span className="ac-end1">› </span>
            <span className="ac-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default AcSingle