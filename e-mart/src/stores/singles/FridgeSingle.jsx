import React from 'react'
import { fridgeData } from '../stores/data/fridge'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './FridgeSingle.css';
import { useCart } from '../stores/context/CartContext';

const FridgeSingle = () => {
    const {id}=useParams()
     const {cartItems,addToCart,removeFromCart}=useCart()
    const product=fridgeData.find((item)=>item.id===id)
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
      <div className="fri-page">
        <div className="fri-img">
          <img src={product.image} alt="" />
        </div>
        <div className="fri-details">
          <div className="fri-des">
            <p>{product.description}</p>
          </div>
          <h4 className="fri-store">visit the store</h4>
          <div className="fri-rating">
            <span className="rating-box">
              {product.rating}
              <span className="fri-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="fri-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="fri-price-section">
            <div className="fri-main-price-section">
              <span className="fri-discount">{product.discount}</span>
              <span className="fri-rupee">₹</span>
              <span className="fri-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="fri-mrp">₹{product.mrp}</span>
          </div>
          <div className="fri-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="fri-emi-link">EMI options</span>
            </div>
          </div>
          <div className="fri-offers-Container">
            <div className="fri-offers-header">
              <span className="fri-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="fri-offer-cards">
              <div className="fri-card1">
                <h4 className="fri-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="fri-card1-p">pay balance when...</p>
                <div className="fri-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="fri-card2">
                <h4 className="fri-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="fri-card2-p">select credit cards...</p>
                <div className="fri-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="fri-card3">
                <h4 className="fri-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="fri-card3-p"> credit cards...</p>
                <div className="fri-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="fri-button">
            <button  onClick={()=> addToCart(product)}className="fri-button1"> Add to cart</button>
            <button className="fri-button2"> Buy Now</button>
          </div>
          <div className="fri-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, friex) => {
                  return (
                    <li key={friex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="fri-ends">
            <span className="fri-end1">› </span>
            <span className="fri-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default FridgeSingle