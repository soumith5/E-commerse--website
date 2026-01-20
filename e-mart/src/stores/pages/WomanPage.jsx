import React from 'react'
import { womanData } from '../data/woman'
import Navbar from '../components/Navbar'
import './WomanPage.css';
import { Link } from 'react-router-dom';

const WomanPage = () => {
    return (
  <>
  <Navbar/>
    <div className="womanpage">{
        womanData.map((item)=>{
               return(
                <div key={item.id}>
                    <Link to={`/womanswear/${item.id}`}>
                    <div className="womanpageImg">
                    <img  className="womanpagePro" src={item.image} alt=""/>
                </div>   
                    </Link>
                    <div className="womanpagePro1">
                {item.company},{item.model}
              </div>
                </div> 
               )           
        })}</div></>
  )
}

export default WomanPage