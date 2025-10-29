import React, { useReducer } from "react";
import Button from "./Button";
let initialval = {
  input: "",
  todos: [],
};
function reducerFun(state, action) {
  switch (action.type) {
    case "typedInput":
      return { ...state, input: action.payload };
    case "ADD":
      if (!state.input.trim()) return state;
      return { ...state, todos: [...state.todos, state.input], input: "" };
    case "REMOVE":
      return { ...state, todos: [] };
    case "Cancel_todo":
      return {
        ...state,
        todos: state.todos.filter((_, index) => index !== action.payload),
      };
  }
}

function ReducerPrac2() {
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
      <h2>To-Do List</h2>
      <input
        type="text"
        value={state.input}
        onChange={(e) =>
          dispatch({ type: "typedInput", payload: e.target.value })
        }
      />
      <Button onClick={() => dispatch({ type: "ADD" })} label="add todo" />
      <Button
        onClick={() => dispatch({ type: "REMOVE" })}
        label="remove todo"
      />
      <ul>
        {state.todos.map((todo, index) => {
          return (
            <li key={index}>
              {todo}
              <button
                onClick={() =>
                  dispatch({ type: "Cancel_todo", payload: index })
                }
              >
                cancel
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ReducerPrac2;
