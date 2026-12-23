import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({
  data: { id, title, thumbnail, brand, discountPercentage },
}) => {
  return (
    <Link to={String(id)} style={{ color: "black", textDecoration: "none" }}>
      <div className="card-container">
        <div className="image">
          <img src={thumbnail} alt={title} />
        </div>
        <div className="brand">{brand}</div>
        <div className="title">{title}</div>
        <div className="discount">
          {Math.round(discountPercentage)}% off auto applied at checkout
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
