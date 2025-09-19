import React, { useEffect, useState } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import "./OurProducts.css";
import ProductCard from "../../Components/ProductCard/ProductCard";
import axios from "axios";
import ApiSection from "../../Components/ApiSection/ApiSection";
const OurProducts = () => {

    const [bigData, setBigData] = useState([]);
  
    const getApi = async () => {
      try {
        await axios.get("https://fakestoreapi.com/products").then((res) => {
          setBigData(res.data);
        });
      } catch (error) {
        console.log(error);
      }
    };
    useEffect(() => {
      getApi();
    }, []);

  return (
    <>
      <Header />
             <ApiSection bigData={bigData}/>
      <Footer />
    </>
  );
};

export default OurProducts;
