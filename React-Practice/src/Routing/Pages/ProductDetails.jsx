import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const [product, setProduct] = useState([]);
  const { id } = useParams();

  const fetchDetails = async () => {
    const resp = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await resp.json();
    console.log(data);
    setProduct(data);
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  return (
    <div className="flex flex-col justify-center p-40">
      <h2 className="pb-6 ">
        <strong>Product Details</strong>
      </h2>
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-[25%] h-[60%] object-cover rounded-4xl shadow-lg"
      />
      <br />
      <h1>
        <strong>Title: {product.title}</strong>
      </h1>
      <h2>
        <b> Price: ${product.price}</b>
      </h2>
      <p>
        <strong>Rating: {product.rating}</strong>
      </p>
      <p className="text-wrap w-90">
        <b> Description of the product:</b> {product.description}
      </p>
    </div>
  );
}

export default ProductDetails;
