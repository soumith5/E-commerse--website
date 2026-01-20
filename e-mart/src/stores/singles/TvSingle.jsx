import React from 'react'
import { tvData } from '../stores/data/tv'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './TvSingle.css';
import { useCart } from '../stores/context/CartContext';

const TvSingle = () => {
    const {id}=useParams()
    const {cartItems, addToCart, removeFromCart}=useCart()
    const product=tvData.find((item)=>item.id===id)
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
      <div className="tv-page">
        <div className="tv-img">
          <img src={product.image} alt="" />
        </div>
        <div className="tv-details">
          <div className="tv-des">
            <p>{product.description}</p>
          </div>
          <h4 className="tv-store">visit the store</h4>
          <div className="tv-rating">
            <span className="rating-box">
              {product.rating}
              <span className="tv-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="tv-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="tv-price-section">
            <div className="tv-main-price-section">
              <span className="tv-discount">{product.discount}</span>
              <span className="tv-rupee">₹</span>
              <span className="tv-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="tv-mrp">₹{product.mrp}</span>
          </div>
          <div className="tv-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="tv-emi-link">EMI options</span>
            </div>
          </div>
          <div className="tv-offers-Container">
            <div className="tv-offers-header">
              <span className="tv-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="tv-offer-cards">
              <div className="tv-card1">
                <h4 className="tv-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="tv-card1-p">pay balance when...</p>
                <div className="tv-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="tv-card2">
                <h4 className="tv-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="tv-card2-p">select credit cards...</p>
                <div className="tv-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="tv-card3">
                <h4 className="tv-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="tv-card3-p"> credit cards...</p>
                <div className="tv-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="tv-button">
            <button  onClick={()=>addToCart(product)}className="tv-button1"> Add to cart</button>
            <button className="tv-button2"> Buy Now</button>
          </div>
          <div className="tv-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, tvex) => {
                  return (
                    <li key={tvex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="tv-ends">
            <span className="tv-end1">› </span>
            <span className="tv-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default TvSingle