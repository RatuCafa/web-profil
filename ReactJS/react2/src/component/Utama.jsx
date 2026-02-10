import React from "react";
import {  Route, Routes } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Education from "./Education";
import Coba from "./Coba";

const Utama = () => (
  <Routes>
    <Route exact path="/" element={<Home />} />
    <Route exact path="/About" element={<About />} />
    <Route exact path="/Education" element={<Education />} />
    <Route exact path="/Coba" element={<Coba />} />
  </Routes>
);

export default Utama;
