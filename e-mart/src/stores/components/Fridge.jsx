import React from 'react'
import { fridgeData } from '../data/fridge'
import './Fridge.css';

const Fridge = () => {
    const firstFourImages=fridgeData.slice(0,5);
  return (
   <>
   <h2  className="header">Refrigerators</h2>
    <div className="fridge">{
      firstFourImages .map((item)=>{
               return(
                <div className="fridgeImg" key={item.id}>
                    <img className="fridgePro" src={item.image} alt=""/>
                </div>
               )
         })}</div>
   </>
  )
}

export default Fridge