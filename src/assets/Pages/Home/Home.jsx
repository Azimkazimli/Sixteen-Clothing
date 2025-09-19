import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./home.css";
import Header from "../../Components/Header/Header";
import ProductCard from "../../Components/ProductCard/ProductCard";
import axios from "axios";
import { data } from "react-router-dom";
import Footer from "../../Components/Footer/Footer";
import ApiSection from "../../Components/ApiSection/ApiSection";
const Home = () => {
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
      <main>
        {/* /*?----------------------------Carousel Section---------------------------- */}

        <section className="carousel-section">
          <div
            id="mainCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#mainCarousel"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#mainCarousel"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#mainCarousel"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>

            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/slide_01.jpg"
                  className="d-block "
                  alt=""
                />
                <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
                  <span className="offer-text">BEST OFFER</span>
                  <h2 className="main-title">NEW ARRIVALS ON SALE</h2>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/slide_02.jpg"
                  className="d-block "
                  alt=""
                />
                <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
                  <span className="offer-text">FLASH DEALS</span>
                  <h2 className="main-title">Get your best products</h2>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/slide_03.jpg"
                  className="d-block "
                  alt=""
                />
                <div className="carousel-caption d-flex flex-column justify-content-center align-items-center">
                  <span className="offer-text">LAST MINUTE</span>
                  <h2 className="main-title">Grab last minute deals</h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ApiSection bigData={bigData} />

        {/* /*?----------------------------About Section---------------------------- */}

        <section className="about">
          <div className="about-header">
            <h2 className="about-title">About Sixteen Clothing</h2>
          </div>

          <div className="about-container">
            <div className="about-text">
              <h4 className="product-txt">Looking for the best products?</h4>
              <p className="paragraf">
                <a href="">This template</a> is free to use for your business
                websites. However, you have no permission to redistribute the
                downloadable ZIP file on any template collection website.
                <a href=""> Contact us</a> for more info.
              </p>
              <ul className="about-features">
                <li>
                  <a href="">Lorem ipsum dolor sit amet</a>
                </li>
                <li>
                  <a href="">Consectetur adipisicing elit</a>
                </li>
                <li>
                  <a href="">Aliquid corporis nulla aspernatur</a>
                </li>
                <li>
                  <a href="">Omnis doloremque explicabo</a>
                </li>
                <li>
                  <a href="">Non cum id reprehenderit</a>
                </li>
              </ul>
              <button className="btn">Read More</button>
            </div>
            <div className="about-image">
              <img
                src="https://templatemo.com/templates/templatemo_546_sixteen_clothing/assets/images/feature-image.jpg"
                alt=""
              />
            </div>
          </div>
        </section>

        {/* /*?----------------------------Creative Section---------------------------- */}

        <section className="creative-section">
          <div className="product-creative">
            <div className="min-text-box">
              <h4 className="product-txt">
                Creative &amp; Unique <span className="blue-text">Sixteen</span>{" "}
                Products
              </h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Itaque
                corporis amet elite author nulla.
              </p>
            </div>
            <div className="btn-box">
              <button className="btn">Purchase Now</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;
