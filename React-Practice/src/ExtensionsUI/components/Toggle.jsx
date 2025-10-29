import React, { useContext } from "react";
import icon from "../../../public/extensions_images/logo.svg";
import switcher from "../../../public/extensions_images/icon-sun.svg";
import ServeData from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";
import ExtensionCards from "./ExtensionCards";
function Toggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
//   console.log(theme);

  return (
    <div className=" flex flex-col justify-center items-center   ">
      <div className="bg-gray-700 flex justify-between items-center px-8 py-4  w-[80%] rounded-3xl ">
        <div className="">
          <img src={icon} alt="browser extension icon" className="" />
        </div>
        <div className="hover:bg-gray-400  rounded-md mx-2 p-2 bg-gray-500">
          <img src={switcher} alt="sun icon" onClick={toggleTheme} />
        </div>
      </div>
      {/* <div className="flex justify-between w-[80%]  mt-6 py-2">
        <div>
          <h1 className="text-amber-50 font-bold font-noto ">
            <strong>Extensions List</strong>
          </h1>
        </div>
        <div className="flex justify-between text-amber-50 gap-1.5">
          <button className="px-3 py-1 border-1 rounded-xl bg-amber-500 cursor-pointer">
            All
          </button>
          <button
            className="px-2 py-1 border-1 rounded-xl cursor-pointer"
          >
            Active
          </button>
          <button className="px-2 py-1 border-1 rounded-xl cursor-pointer">
            Inactive
          </button>
        </div>
      </div> */}
      <ServeData />
    </div>
  );
}

export default Toggle;
