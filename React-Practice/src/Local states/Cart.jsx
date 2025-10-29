import React, { useReducer } from "react";
import Button from "./Button";

let initialval = {
  items: [],
  totalPrice: 0,
};

let reducerFun = (state, action) => {
  switch (action.type) {
    case "Add_item":
      const updatedItems = [...state.items, action.payload];
      const updatedTotal = updatedItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );
      return { ...state, items: updatedItems, totalPrice: updatedTotal };

    case "Remove_item":
      return {};
  }
};
const Cart = () => {
  const [state, dispatch] = useReducer(reducerFun, initialval);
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
      <Button
        label="ADD item"
        onClick={() => {
          dispatch({
            type: "Add_item",
            payload: { id: Date.now(), name: "phone", price: 10000, qty: 1 },
          });
        }}
      />
      <Button
        label="Remove item"
        onClick={() => dispatch({ type: "Remove_item", payload: item.id })}
      />
      <ul>
        {state.items.map((item, index) => {
          return <li key={index}>{item.name}-
          {item.price}*{item.qty}</li>;
        })}
      </ul>
    </div>
  );
};

export default Cart;
