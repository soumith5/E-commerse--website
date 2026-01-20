import React from "react";
import { tvData } from "../data/tv";
import Navbar from "../components/Navbar";
import "./TvPage.css";
import { Link } from "react-router-dom";

const TvPage = () => {
  return (
    <>
      <Navbar />
      <div className="tvpage">
        {tvData.map((item) => {
          return (
            <div key={item.id}>
              <Link to={`/tv/${item.id}`}>
                <div className="tvpageImg">
                  <img className="tvpagePro" src={item.image} alt="" />
                </div>
              </Link>
              <div className="tvpagePro1">
                {item.company},{item.model}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default TvPage;
