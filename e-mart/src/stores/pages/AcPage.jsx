import React from "react";
import { acData } from "../data/proData";
import Navbar from "../components/Navbar";
import "./AcPage.css";
import { Link } from "react-router-dom";

const AcPage = () => {
  return (
    <>
      <Navbar />
      <div className="acpage">
        {acData.map((item) => {
          return (
            /* The key MUST be on this first div, not the Link or Img */
            <div key={item.id}>
              <Link to={`/ac/${item.id}`}>
                <div className="acpageImg">
                  <img className="acpagePro" src={item.image} alt=" " />
                </div>
              </Link>
              <div className="acpagePro1">
                {item.company},{item.model}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default AcPage;
