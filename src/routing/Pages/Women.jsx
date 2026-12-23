import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCart from "../../ProductCard";
import { Link } from "react-router-dom";

const Women = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res1 = await axios.get(
          "https://dummyjson.com/products/category/womens-dresses",
        );
        setProducts(res1.data.products);
        console.log(res1);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return (
    <div className="products">
      {products.map((products) => (
        <Link key={products.id} to={String(products.id)}>
          <ProductCart
            data={{
              ...products,
              discount: Math.round(products.discountPercentage),
            }}
          ></ProductCart>
        </Link>
      ))}
    </div>
  );
};

export default Women;
