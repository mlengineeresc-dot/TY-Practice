import React  from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <nav className="h-40px">
      <ul className="flex justify-evenly items-center  bg-amber-500 h-15 text-lg ">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/products">Products</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
