import React from "react";
import ChildA from "./ChildA";
import { UserContext } from "./UserContext";


function Parent1() {
  const data = { name: "react" };
  const add=()=>{
    console.log("add function");
    
  }
  return (
    <UserContext.Provider value={{data,add}}  >
      <h1>Parent</h1>
      <ChildA />
    </UserContext.Provider>
  );
}

export default Parent1;
