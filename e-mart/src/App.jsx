import React from "react";
import "./App.css";
import LandingPage from "./stores/pages/LandingPage";
import { Routes, Route } from "react-router-dom";
import Watch from "./stores/components/Watch";
import MobilePage from "./stores/pages/MobilePage";
import MensWear from "./stores/pages/MensPage";
import SpeakerPage from "./stores/pages/SpeakerPage";
import WatchePage from "./stores/pages/WatchePage";
import AcPage from "./stores/pages/AcPage";
import KitchenPage from "./stores/pages/KitchenPage";
import FridgePage from "./stores/pages/FridgePage";
import TvPage from "./stores/pages/TvPage";
import WomanPage from "./stores/pages/WomanPage";
import ComputerPage from "./stores/pages/ComputerPage";
import MobileSingle from "./singles/MobileSingle";
import ComputerSingle from "./singles/ComputerSingle";
import SpeakerSingle from "./singles/SpeakerSingle";
import WatchSingle from "./singles/WatchSingle";
import MenswearSingle from "./singles/MenswearSingle";
import TvSingle from "./singles/TvSingle";
import FridgeSingle from "./singles/FridgeSingle";
import KitchenSingle from "./singles/KitchenSingle";
import AcSingle from "./singles/AcSingle";
import WomanwearSingle from "./singles/WomanwearSingle";
import Navbar from "./stores/components/Navbar";
import UserCart from "./stores/UserCart";

const App = () => {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/mobiles" element={<MobilePage />} />
          <Route path="/menswear" element={<MensWear />} />
          <Route path="/speakers" element={<SpeakerPage />} />
          <Route path="/watches" element={<WatchePage />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          <Route path="/ac" element={<AcPage />} />
          <Route path="/fridge" element={<FridgePage />} />
          <Route path="/tv" element={<TvPage />} />
          <Route path="/womanswear" element={<WomanPage />} />
          <Route path="/computers" element={<ComputerPage />} />
          <Route path="/mobiles/:id" element={<MobileSingle />} />
          <Route path="/computers/:id" element={<ComputerSingle />} />
          <Route path="/speakers/:id" element={<SpeakerSingle />} />
          <Route path="/watches/:id" element={<WatchSingle />} />
          <Route path="/menswear/:id" element={<MenswearSingle />} />
          <Route path="/tv/:id" element={<TvSingle />} />
          <Route path="/fridge/:id" element={<FridgeSingle />} />
          <Route path="/kitchen/:id" element={<KitchenSingle />} />
          <Route path="/ac/:id" element={<AcSingle />} />
          <Route path="/womanswear/:id" element={<WomanwearSingle />} />
          <Route path="/cart" element={<UserCart />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
