import React, { useReducer } from "react";
import Button from "./Button";

const initialValue = { count: 0 };
function reducerFun(state, action) {
  switch (action.type) {
    case "Increment":
      return { count: state.count + 1 };
    case "Decrement":
      return { count: state.count - 1 };
    case "Addition":
      return { count: state.count + action.payload };
    case "Subtraction":
      return { count: state.count - action.payload };
    case "Multiplication":
      return { count: state.count * action.payload };
    case "Division":
      return { count: state.count / action.payload };
  }
}
function ReducerPrac() {
  const [state, dispatch] = useReducer(reducerFun, initialValue);
  return (
    <div
      style={{
        height: 500,
        width: 500,
        border: "2px solid white",
        boxShadow: "3px 3px 10px blue",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <h1>Counter App</h1>
      <p>Current Count:{state.count}</p>
      <Button
        label="Increment"
        onClick={() => dispatch({ type: "Increment" })}
      />
      <Button
        label="Decrement"
        onClick={() => dispatch({ type: "Decrement" })}
      />
      <Button
        label="Addition"
        onClick={() => dispatch({ type: "Addition", payload: 10 })}
      />
      <Button
        label="Subtraction"
        onClick={() => dispatch({ type: "Subtraction", payload: 10 })}
      />
      <Button
        label="Multiplication"
        onClick={() => dispatch({ type: "Multiplication", payload: 10 })}
      />
      <Button
        label="Division"
        onClick={() => dispatch({ type: "Division", payload: 10 })}
      />
    </div>
  );
}

export default ReducerPrac;
