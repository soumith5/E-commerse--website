import React from 'react'
import {menData} from '../data/men.js'
import Navbar from '../components/Navbar.jsx'
import "./MensPage.css";
import { Link } from 'react-router-dom';



const MensWear = () => {
  return (
   <>
   <Navbar/>
    <div className="menpage">{
        menData.map((item)=>{
                     return(
                        <div key={item.id}>
                            <Link to={`/menswear/${item.id}`}>
                            <div className="menpageImg">
                             <img className="menpagePro" src={item.image} alt=""/>
                            </div>
                           <div className="menpagePro1">
                              {item.brand}  {item.type}
                           </div>
                           </Link>
                        </div>
                     )
                })}</div>
   </>
  )
}

export default MensWear