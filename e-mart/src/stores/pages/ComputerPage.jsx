import React from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar'
import './ComputerPage.css';
import { Link } from 'react-router-dom';

const ComputerPage = () => {
  return (
    <>
    <Navbar/>
    <div className="computerpage">{ 
        computerData.map((item)=>{
          return(
            <div key={item.id}>
                <Link to={`/computers/${item.id}`}>
                <div className="computerpageImg">
                    <img  className="computerpagePro"src={item.image} alt=""/>
                </div>
            </Link>
            <div className="computerpagePro1">
                {item.company},{item.model}
              </div>
            </div>
          )
        })}
         </div></>
  )
}

export default ComputerPage