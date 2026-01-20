import React from 'react'
import {watchData} from '../data/watch.js'
import './Watch.css';

const Watch = () => {
    const firstFourImages=watchData.slice(0,5);
  return (
   <>
   <h2  className="header"> Watch</h2>
    <div className="watch">{
        firstFourImages .map((item)=>{
            return(
                <div className="watchImg" key={item.id}>
                    <img className="watchPro" src={item.image} alt=""/>

                </div>
            )
         })}</div></>
  )
}

export default Watch