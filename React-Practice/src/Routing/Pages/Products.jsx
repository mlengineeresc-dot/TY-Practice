import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";

const Products = () => {
  let [products, setProducts] = useState([]);
  let [error, setError] = useState(null);
  let [input, setInput] = useState("");
  let fetchData = async () => {
    try {
      let res = await fetch("https://dummyjson.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      let data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  let handleChange = (e) => {
    let word = e.target.value.toLowerCase()
    setInput(word);
  };
   const filteredProducts = products.filter((product) =>
     product.title.toLowerCase().includes(input)
   );
  return (
    <>
      <input
        type="search"
        className="border w-200 p-2 my-2"
        placeholder="search here"
        onChange={handleChange}
      />
      <div className="grid grid-cols-4 gap-4 ">
        {
          filteredProducts.map((product) => (
            <ProductCard 
            key={product.id}
              id={product.id}
              title={product.title}
              rating={product.rating}
              price={product.price}
              thumbnail={product.thumbnail}
              description={product.description}
            />
          ))}
      </div>
    </>
  );
};

export default Products;
