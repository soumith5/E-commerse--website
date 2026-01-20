import React from 'react'
import './Computer.css';
import {computerData} from "../data/computers";
const Computer = () => {
    const  firstFourImages=computerData.slice(0,5)
  return (
   <>
   <h2>Computers</h2>
    <div className="computer">{
        firstFourImages.map((item)=>{
          return(
            <div className="computerImg" key={item.id}>
              <img  className="computerPro"  src={item.image}  alt=""/>
                   </div>
           )
       })}</div>
   </>
  )
}

export default Computer