import React from "react";
import { speakerData } from "../data/speaker";
import Navbar from "../components/Navbar";
import "./SpeakerPage.css";
import { Link } from "react-router-dom";

const SpeakerPage = () => {
  return (
    <>
      <Navbar />
      <div className="speakerpage">
        {speakerData.map((item) => {
          return (
            <div key={item.id}>
              <Link to={`/speakers/${item.id}`}>
                <div className="speakerpageImg">
                  <img className="speakerpagePro" src={item.image} alt="" />
                </div>
              </Link>
              <div className="speakerpagePro1">
                {item.company},{item.model}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SpeakerPage;
