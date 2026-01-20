import React from "react";
import { mobileData } from "../stores/data/mobiles";
import { useParams } from "react-router-dom";
import "./MobileSingle.css";
import Navbar from "../stores/components/Navbar";
import { useCart } from "../stores/context/CartContext";

const MobileSingle = () => {
  const { id } = useParams();
  const{cartItems, addToCart, removeFromCart}=useCart();
  const product = mobileData.find((item) => item.id === id);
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
      <div className="ind-page">
        <div className="ind-img">
          <img src={product.image} alt="" />
        </div>
        <div className="ind-details">
          <div className="ind-des">
            <p>{product.description}</p>
          </div>
          <h4 className="ind-store">visit the store</h4>
          <div className="ind-rating">
            <span className="rating-box">
              {product.rating}
              <span className="ind-stars">★★★★☆</span>
            </span>
            <span className="reviewcount">({product.reviews})</span>
          </div>
          <h4 className="ind-brought"> 100+ brought in past month</h4>
          <hr />
          <div className="ind-price-section">
            <div className="ind-main-price-section">
              <span className="ind-discount">{product.discount}</span>
              <span className="ind-rupee">₹</span>
              <span className="ind-final-price">{product.price}</span>
            </div>
            M.R.P :<span className="ind-mrp">₹{product.mrp}</span>
          </div>
          <div className="ind-tax">
            <div className="tax-info">Inclusive of all taxes</div>
            <div>
              <span className="emi-bold"> EMI</span>
              <span> starts at ₹625. No Cost EMI available </span>
              <span className="ind-emi-link">EMI options</span>
            </div>
          </div>
          <div className="ind-offers-Container">
            <div className="ind-offers-header">
              <span className="ind-header1">% </span>
              <span className="header2">offers</span>
            </div>
            <div className="ind-offer-cards">
              <div className="ind-card1">
                <h4 className="ind-card1-header">Cashback</h4>
                <p>Upto ₹533.00</p>
                <p>cashback as Amazon</p>
                <p className="ind-card1-p">pay balance when...</p>
                <div className="ind-offer-link1">
                  <span className="card1-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="ind-card2">
                <h4 className="ind-card2-header">No Cost EMI</h4>
                <p>Upto ₹650.21 </p>
                <p>intrest savings on</p>
                <p className="ind-card2-p">select credit cards...</p>
                <div className="ind-offer-link2">
                  <span className="card2-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
              <div className="ind-card3">
                <h4 className="ind-card3-header">Bank Offer</h4>
                <p>Upto ₹1000.00 </p>
                <p>discount on select</p>
                <p className="ind-card3-p"> credit cards...</p>
                <div className="ind-offer-link3">
                  <span className="card3-ender">1 offer </span>
                  <span className="blue-arrow">›</span>
                </div>
              </div>
            </div>
          </div>
          <div className="ind-button">
            <button  onClick={() => addToCart(product)} className="ind-button1"> Add to cart</button>
            <button className="ind-button2"> Buy Now</button>
          </div>
          <div className="ind-about">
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
          <div className="ind-ends">
            <span className="ind-end1">› </span>
            <span className="ind-end2">see more product details</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileSingle;
