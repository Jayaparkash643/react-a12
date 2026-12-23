import React from "react";
import ProductCart from "./ProductCart";
const Product1 = {
  title: "Puma R78 Soft Cushioned Sneakers",
  image:
    "https://m.media-amazon.com/images/I/71biQP-kH1L._AC_SX416_CB1169409_QL70_.jpg ",
  colors: 5,
  discount: 20,
};
const Product2 = {
  title: "Puma R78 Soft Cushioned Sneakers",
  image:
    "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS55PofRMxBiJPOtVuU_coYkdgYmyWax0ZbriiVUF_4C6gU6Pf4TK2H9DVb2TRMJOvu0zb0zLWfyzl_A5ttR5FCU81MeMi33Osqu6yNzvwOdAgzX6-SfE1778pVidllpuK-7ZMxtQ&usqp=CAc",
  colors: 5,
  discount: 15,
};
const Product3 = {
  title: "Puma R78 Soft Cushioned Sneakers",
  image:
    "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/312492/03/sv01/fnd/IND/fmt/png/PUMA-QuickBlaze-Men's-Everyday-Running-Shoes",
  colors: 5,
  discount: 15,
};

const Product4 = {
  title: "Puma R78 Soft Cushioned Sneakers",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1qDsyUdwN9k-9789ZGlkzNywLks86DqM2wpCh6YubyA&s",
  colors: 5,
  discount: 15,
};




const Products = () => {
  return (
    <div className="products">
      <ProductCart data={Product1} />
      <ProductCart data={Product2} />
      <ProductCart data={Product3} />
      <ProductCart data={Product4} />
    </div>
  );
};

export default Products;
