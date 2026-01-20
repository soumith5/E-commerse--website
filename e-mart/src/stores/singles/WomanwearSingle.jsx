import React from 'react'
import { womanData } from '../stores/data/woman'
import { useParams } from 'react-router-dom'
import Navbar from "../stores/components/Navbar";
import './WomanwearSingle.css';
import { useCart } from '../stores/context/CartContext';

const WomanwearSingle = () => {
     const {id}=useParams()
     const {cartItems, addToCart, removeFromCart}=useCart()
    const product=womanData.find((item)=>item.id===id)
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
      <div className="woman-page">
        <div className="woman-img">
          <img src={product.image} alt="" />
        </div>
        <div className="woman-details">
          <div className="woman-des">
            <p>{product.description}</p>
          </div>
          <h4 className="woman-store">visit the store</h4>
          <div className="woman-rating">
            <span className="rating-box">
              {product.rating}
              <span className="woman-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="woman-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="woman-price-section">
            <div className="woman-main-price-section">
              <span className="woman-discount">{product.discount}</span>
              <span className="woman-rupee">₹</span>
              <span className="woman-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="woman-mrp">₹{product.mrp}</span>
          </div>
          <div className="woman-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="woman-emi-link">EMI options</span>
            </div>
          </div>
          <div className="woman-offers-Container">
            <div className="woman-offers-header">
              <span className="woman-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="woman-offer-cards">
              <div className="woman-card1">
                <h4 className="woman-card1-header">Cashback</h4>
                <p>Upto ₹53.00</p>
                <p>cashback as Amazon</p>
                <p className="woman-card1-p">pay balance when...</p>
                <div className="woman-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div> 
           </div>
          </div>
          <div className="woman-button">
            <button  onClick={()=> addToCart(product)}className="woman-button1"> Add to cart</button>
            <button className="woman-button2"> Buy Now</button>
          </div>
          <div className="woman-about">
            <h4>About this item</h4>
            <ul>
              {product.aboutItem ? (
                product.aboutItem.split("|").map((point, womanex) => {
                  return (
                    <li key={womanex} style={{ marginBottom: "10px" }}>
                      {point.trim()}{" "}
                    </li>
                  );
                })
              ) : (
                <li>Nodetails available here</li>
              )}
            </ul>
          </div>
          <div className="woman-ends">
            <span className="woman-end1">› </span>
            <span className="woman-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default WomanwearSingle