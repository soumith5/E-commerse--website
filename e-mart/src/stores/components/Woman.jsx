import React from 'react'
import {womanData} from '../data/woman.js'
import './Woman.css';

const Woman = () => {
    const firstFourImages=womanData.slice(0,4);
  return (
    <>   <h2 className="header">Womens Wear</h2>
    <div className="woman">{
         firstFourImages.map((item)=>{
          return(
            <div className="womanImg" key={item.id}>
              <img  className="womanPro"  src={item.image}  alt=""/>
                   </div>
           )
       })}</div></>
  )
}

export default Woman