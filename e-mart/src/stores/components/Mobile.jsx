import React from "react";
import { mobileData } from "../data/mobiles.js";
const Mobile = () => {
  const firstFourImages = mobileData.slice(0,5);

  return (
    <>
    <h2  className="header">Mobile</h2>
    <div className="mobileBar">
      {firstFourImages.map((item) => {
        return (
          <div className="mobileImg" key={item.id}>
            <img className="mobilePro" src={item.image} alt="" />
          </div>
        );
      })}
    </div></>
  );
};

export default Mobile;
