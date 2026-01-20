import React from 'react'
import {speakerData} from '../data/speaker.js'
import "./Speaker.css";

const Speaker = () => {
    const firstFourImages= speakerData.slice(0,5);
  return (
    <>
    <h2  className="header">Speaker</h2>
    <div className="speaker">{
       firstFourImages.map((item)=>{
             return (
                <div className="speakerImg" key={item.id}>
                 <img className="speakerPro" src={item.image} alt=""/>
                </div>
             )
        }) }</div></>
  )
}

export default Speaker