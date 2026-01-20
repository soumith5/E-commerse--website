import React from 'react'
import { kitchenData } from '../data/kitchen'
import './Kitchen.css';

const Kitchen = () => {
    const firstFourImages=kitchenData.slice(0,5);
  return (
    <>
    <h2  className="header">Kitchen</h2>
    <div className="kitchen">{
      firstFourImages.map((item)=>{
          return(
            <div className="kitchenImg" key={item.id}>
              <img  className="kitchenPro"  src={item.image}  alt=""/>
                   </div>
           )
       })}
    </div>
    </>
  )
}
export default Kitchen