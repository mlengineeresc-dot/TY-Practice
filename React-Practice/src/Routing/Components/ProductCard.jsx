// components/ProductCard.jsx

import { useNavigate } from "react-router-dom";
export default function ProductCard({ title, price, description, thumbnail,id }) {
  let navigate = useNavigate();
  return (
    <div className="border-solid rounded-sm my-2 shadow-md flex flex-col justify-center bg-amber-100 ">
      <img src={thumbnail} alt={title} className=" border-b" />
      <h3 className="">{title}</h3>
      <p>
        <b>${price}</b>
      </p>
      <button
        className="bg-black border-none px-2 py-3 cursor rounded-sm text-white "
        onClick={() => navigate(`/products/${id}`)}
      >
        View details
      </button>
    </div>
  );
}
