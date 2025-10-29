import React, { useContext } from "react";
import Toggle from "../components/Toggle";
import ExtensionCards from "../components/ExtensionCards";
import { ThemeContext } from "../context/ThemeContext";

function MainUi() {
  const {theme}=useContext(ThemeContext)
  
  return (
    <div
      className={`w-full h-full ${
        theme === "dark"
          ? "bg-[linear-gradient(180deg,#040918_0%,#091540_100%)]"
          : "bg-[linear-gradient(180deg,#EBF2FC_0%,#EEF8F9_100%)]"
      }`}
      // style={{
      //   background:
      //     theme === "dark"
      //       ? "linear-gradient(180deg,#040918 0%,#091540 100%)"
      //       : "linear-gradient(180deg,#EBF2FC 0%,#EEF8F9 100%)",
      // }}
    >
      <div className="container mx-auto py-4">
        <Toggle />
      </div>
    </div>
  );
}

export default MainUi;
