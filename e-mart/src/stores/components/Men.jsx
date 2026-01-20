import React from 'react'
import {menData} from '../data/men.js'

const Men = () => {
  const firstFourImages=menData.slice(0,5)
  return (
   <>
     <h2  className="header">Mens Wear</h2>
    <div className="menBar">
          {   firstFourImages.map((item)=>{
             return (
                 <div className="menImg" key={item.id}>
                  <img className="menPro" src={item.image} alt=""/>
                 </div>

             )
          })

          }
    </div>
   </>
  )
}

export default Men;