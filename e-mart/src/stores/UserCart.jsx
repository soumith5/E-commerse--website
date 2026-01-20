import React from 'react'
import { useCart } from './context/CartContext'
import Navbar from './components/Navbar'
import './UserCart.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faIndianRupeeSign } from '@fortawesome/free-solid-svg-icons';
const UserCart = () => {
    const{cartItems, addToCart, removeFromCart}=useCart()
    
    if (!cartItems || cartItems.length === 0) {
        return <div className="empty-cart">Your E-Mart cart is empty.</div>
    }
  return (
   <>
   <Navbar/>
    <div>{cartItems.map((item)=>{
        return(
            <div className="cart-section">
                   <div className="cart-img">
                    <img  src={item.image} alt=""/>
                   </div>
                   <div className="cart-details">
                    <div className="cart-items">
                    <h2>{item.company}{item.model}</h2>
                    <h3 className="cart-price">
                        <FontAwesomeIcon icon={faIndianRupeeSign}/>{item.price}</h3>
                    </div>
                    <button className='remove-btn' 
                                onClick={() => removeFromCart(item)}>
                        Remove from Cart
                    </button>
                   </div>

            </div>
        )
    })}
    </div>
   </>
  )
}

export default UserCart