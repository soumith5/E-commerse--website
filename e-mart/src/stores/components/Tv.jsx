import React from 'react'
import'./Tv.css';
import {tvData} from '../data/tv.js'

const Tv = () => {
    const firstFourImages=tvData.slice(0,5);
  return (
    <>
    <h2  className="header">TV</h2>
    <div className="ac">{
      firstFourImages.map((item)=>{
             return (
                <div className="acImg" key={item.id}>
                 <img className="acPro" src={item.image} alt=""/>
                </div>
             )
        }) }</div></>
  )
}

export default Tv