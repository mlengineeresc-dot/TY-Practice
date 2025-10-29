import React, { useContext } from "react";
import { UserContext } from "./UserContext";

function ChildB() {
  // console.log(data2);
  // const{name}=data2
  const { name, add } = useContext(UserContext);
  //   console.log(d1);

  return (
    <div>
      <p>{name}</p>
      {add()}
    </div>
  );
}

export default ChildB;
