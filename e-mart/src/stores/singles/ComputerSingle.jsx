import React from 'react'
import { computerData } from '../stores/data/computers'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './ComputerSingle.css'
import { useCart } from '../stores/context/CartContext';

const ComputerSingle = () => {
    const {id}=useParams()
    const {cartItems,addToCart,removeFromCart}=useCart()
    const product=computerData.find((item)=>item.id===id)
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
      <div className="com-page">
        <div className="com-img">
          <img src={product.image} alt="" />
        </div>
        <div className="com-details">
          <div className="com-des">
            <p>{product.description}</p>
          </div>
          <h4 className="com-store">visit the store</h4>
          <div className="com-rating">
            <span className="rating-box">
              {product.rating}
              <span className="com-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="com-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="com-price-section">
            <div className="com-main-price-section">
              <span className="com-discount">{product.discount}</span>
              <span className="com-rupee">₹</span>
              <span className="com-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="com-mrp">₹{product.mrp}</span>
          </div>
          <div className="com-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="com-emi-link">EMI options</span>
            </div>
          </div>
          <div className="com-offers-Container">
            <div className="com-offers-header">
              <span className="com-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="com-offer-cards">
              <div className="com-card1">
                <h4 className="com-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="com-card1-p">pay balance when...</p>
                <div className="com-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="com-card2">
                <h4 className="com-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="com-card2-p">select credit cards...</p>
                <div className="com-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="com-card3">
                <h4 className="com-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="com-card3-p"> credit cards...</p>
                <div className="com-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="com-button">
            <button onClick={()=> addToCart(product)} className="com-button1"> Add to cart</button>
            <button className="com-button2"> Buy Now</button>
          </div>
          <div className="com-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, comex) => {
                  return (
                    <li key={comex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="com-ends">
            <span className="com-end1">› </span>
            <span className="com-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default ComputerSingle