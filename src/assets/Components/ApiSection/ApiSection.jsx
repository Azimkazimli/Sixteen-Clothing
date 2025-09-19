import React from "react";
import ProductCard from "../ProductCard/ProductCard";

const ApiSection = ({bigData}) => {
  return (
      <section>
        <div className="product-data">
          {bigData &&
            bigData.map((item, index) => (
              <ProductCard key={index} item={item} />
            ))}
        </div>
      </section>
  );
};

export default ApiSection;
