import "./detail.css";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

const Detail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getApi = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setData(res.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      getApi();
    }
  }, [id]);

  if(loading){
    return (
    <div>LOading...</div>
    )
  }

  return (
    <>
      <Header />

      <div className="product-page">
        {data ? (
          <div className="product-detail">
            <div className="picture">
              <img src={data.image} alt="" />
            </div>
            <div className="product-content">
              <h2>{data.title}</h2>
              <p>{data.description}</p>
              <span>${data.price} $</span>

              <button className="buy-btn">Buy now</button>
            </div>
          </div>
        ) : (
          <>Loading...</>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Detail;
