import React from 'react'
import { kitchenData } from '../stores/data/kitchen'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './KitchenSingle.css';
import { useCart } from '../stores/context/CartContext';

const KitchenSingle = () => {
   const {id}=useParams()
   const {cartItems,addToCart,removeFromCart}=useCart()
    const product=kitchenData.find((item)=>item.id===id)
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
      <div className="kit-page">
        <div className="kit-img">
          <img src={product.image} alt="" />
        </div>
        <div className="kit-details">
          <div className="kit-des">
            <p>{product.description}</p>
          </div>
          <h4 className="kit-store">visit the store</h4>
          <div className="kit-rating">
            <span className="rating-box">
              {product.rating}
              <span className="kit-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="kit-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="kit-price-section">
            <div className="kit-main-price-section">
              <span className="kit-discount">{product.discount}</span>
              <span className="kit-rupee">₹</span>
              <span className="kit-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="kit-mrp">₹{product.mrp}</span>
          </div>
          <div className="kit-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="kit-emi-link">EMI options</span>
            </div>
          </div>
          <div className="kit-offers-Container">
            <div className="kit-offers-header">
              <span className="kit-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="kit-offer-cards">
              <div className="kit-card1">
                <h4 className="kit-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="kit-card1-p">pay balance when...</p>
                <div className="kit-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="kit-card2">
                <h4 className="kit-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="kit-card2-p">select credit cards...</p>
                <div className="kit-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="kit-card3">
                <h4 className="kit-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="kit-card3-p"> credit cards...</p>
                <div className="kit-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="kit-button">
            <button  onClick={()=> addToCart(product)}className="kit-button1"> Add to cart</button>
            <button className="kit-button2"> Buy Now</button>
          </div>
          <div className="kit-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, kitex) => {
                  return (
                    <li key={kitex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="kit-ends">
            <span className="kit-end1">› </span>
            <span className="kit-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default KitchenSingle