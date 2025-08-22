import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import productsData from "../data/productsData";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setProducts(productsData), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Our Products</h2>
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center mb-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
