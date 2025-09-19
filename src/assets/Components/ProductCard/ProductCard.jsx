import { useNavigate } from "react-router-dom";
import "./productcard.css";
import { FaStar } from "react-icons/fa";
const ProductCard = ({ item }) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="product-box">
        <div className="image">
          <img src={item.image} alt="" />
        </div>
        <div className="product-info">
          <h2>
            {(item.title.length > 50
              ? item.title.split("").splice(0.3).join("")
              : item.title) + "..."}
          </h2>
          <span>${item.price} $</span>

          <div className="stars-reviews">
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <span>Reviews (24)</span>
          </div>

          <button onClick={() => navigate(`/detail/${item.id}`)}>
            Detail get
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
