import { createContext, useState } from "react";
export const UserContext = createContext();

import logos from "../data.json";
import ExtensionCards from "../components/ExtensionCards";
// console.log(logos);

function ServeData() {
  return (
    <>
      <UserContext.Provider value={logos}>

        <ExtensionCards />
      </UserContext.Provider>
    </>
  );
}
export default ServeData;
