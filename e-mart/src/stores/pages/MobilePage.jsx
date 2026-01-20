import React from 'react'
import { mobileData } from '../data/mobiles'
import "./MobilePage.css";
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
 
 const MobilePage = () => {
   return (
    <>
    <Navbar/>
     <div className="mobilepage">{
        mobileData.map((item)=>{
             return(
                <div key={item.id}>
                  <Link to={`/mobiles/${item.id}`}>
                  <div className="mobilepageImg">
                     <img className="mobilepagePro" src={item.image} alt=""/>
                    </div>
                    <div className="mobilepagePro1">
                       {item.company},{item.model}
                    </div>
                  </Link>
                </div>
             )
        })}</div>
    </>
   )
 }
 
 export default MobilePage