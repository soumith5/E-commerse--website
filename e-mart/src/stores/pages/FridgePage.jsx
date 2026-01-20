import React from 'react'
import { fridgeData } from '../data/fridge'
import Navbar from '../components/Navbar'
import './FridgePage.css';
import { Link } from 'react-router-dom';


const FridgePage = () => {
 return (
  <>
  <Navbar/>
    <div className="fridgepage">{
        fridgeData.map((item)=>{
               return(
                <div key={item.id}>
                    <Link to={`/fridge/${item.id}`}>
                    <div className="fridgepageImg">
                    <img  className="fridgepagePro" src={item.image} alt=""/>
                </div> 
                 </Link>
                 <div className="fridgepagePro1">
                {item.company},{item.model}
              </div>
                </div>
               )           
        })}</div></>
  )
}

export default FridgePage