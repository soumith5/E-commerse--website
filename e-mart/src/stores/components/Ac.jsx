import React from 'react'
import { acData } from '../data/proData'
import  './Ac.css';

const Ac = () => {
    const firstFourImages=acData.slice(0,5);
  return (
    <>
    <h2 className="header"> A/C </h2>
    <div className="ac">{
       firstFourImages.map((item)=>{
             return (
                <div className="acImg" key={item.id}>
                 <img className="acPro" src={item.image} alt=""/>
                </div>
             )
        }) }</div>
    </>
  )
}

export default Ac