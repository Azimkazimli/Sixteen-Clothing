import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./assets/Pages/Home/Home";
import Detail from "./assets/Pages/Detail/Detail";
import OurProducts from "./assets/Pages/OurProducts/OurProducts";
import AboutUs from "./assets/Pages/AboutUs/AboutUs";
import ContactUs from "./assets/Pages/ContactUs/ContactUs";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/OurProducts" element={<OurProducts />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />



        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
