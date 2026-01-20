import React from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar'
import "./KitchenPage.css";
import { Link } from 'react-router-dom';


const KitchenPage = () => {
  return (
  <>
  <Navbar/>
    <div className="kitchenpage">{
        kitchenData.map((item)=>{
               return(
               <div key={item.id}>
                <Link to={`/kitchen/${item.id}`}>
                 <div className="kitchenpageImg">
                    <img  className="kitchenpagePro" src={item.image} alt=""/>
                </div>
                 </Link>
                 <div className="kitchenpagePro1">
                {item.company},{item.model}
              </div>
               </div>   
               )           
        })}</div></>
  )
}

export default KitchenPage   