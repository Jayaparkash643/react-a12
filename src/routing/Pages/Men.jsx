import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import ProductCard from "../../ProductCard";
import { Link } from "react-router-dom";

const Men = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://dummyjson.com/products/category/mens-shirts",
        );
        setProduct(res.data.products);
        console.log(res);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  console.log(product);
  return (
    <div className="container">
      {product.map((product) => {
        return <ProductCard key={product.id} data={product}></ProductCard>;
      })}
    </div>
  );
};

export default Men;
