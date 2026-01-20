import React from 'react'
import { speakerData } from '../stores/data/speaker'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './SpeakerSingle.css';
import { useCart } from '../stores/context/CartContext';
const SpeakerSingle = () => {
     const {id}=useParams()
     const {cartItems, addToCart, removeFromCart}=useCart()
     const product=speakerData.find((item)=>item.id===id)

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
      <div className="spe-page">
        <div className="spe-img">
          <img src={product.image} alt="" />
        </div>
        <div className="spe-details">
          <div className="spe-des">
            <p>{product.description}</p>
          </div>
          <h4 className="spe-store">visit the store</h4>
          <div className="spe-rating">
            <span className="rating-box">
              {product.rating}
              <span className="spe-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="spe-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="spe-price-section">
            <div className="spe-main-price-section">
              <span className="spe-discount">{product.discount}</span>
              <span className="spe-rupee">₹</span>
              <span className="spe-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="spe-mrp">₹{product.mrp}</span>
          </div>
          <div className="spe-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="spe-emi-link">EMI options</span>
            </div>
          </div>
          <div className="spe-offers-Container">
            <div className="spe-offers-header">
              <span className="spe-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="spe-offer-cards">
              <div className="spe-card1">
                <h4 className="spe-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="spe-card1-p">pay balance when...</p>
                <div className="spe-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="spe-card2">
                <h4 className="spe-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="spe-card2-p">select credit cards...</p>
                <div className="spe-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="spe-card3">
                <h4 className="spe-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="spe-card3-p"> credit cards...</p>
                <div className="spe-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="spe-button">
            <button  onClick={()=> addToCart(product)}className="spe-button1"> Add to cart</button>
            <button className="spe-button2"> Buy Now</button>
          </div>
          <div className="spe-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, speex) => {
                  return (
                    <li key={speex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="spe-ends">
            <span className="spe-end1">› </span>
            <span className="spe-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default SpeakerSingle;