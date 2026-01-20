import React from 'react'
import {watchData} from '../data/watch.js'
import Navbar from '../components/Navbar'
import './WatchPage.css';
import { Link } from 'react-router-dom';

const WatchePage = () => {
  return (
    <>
    <Navbar/>
    <div className="watchpage">{
        watchData.map((item)=>{
            return(
               <div key={item.id}>
                 <Link to={`/watches/${item.id}`} >
                 <div className="watchpageImg">
                    <img className="watchpagePro" src={item.image} alt=" "/>
                </div>
                 </Link>
                  <div className="watchpagePro1">
                {item.company},{item.model}
              </div>
               </div>
            )
        })}</div></>
  )
}

export default WatchePage