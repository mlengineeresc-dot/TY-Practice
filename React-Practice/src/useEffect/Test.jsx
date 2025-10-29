// import { useReducer } from "react";
// let initialValue = {
//   input: "",
//
// };
// function reducerFun(state, action) {
//   switch (action.type) {
//     case "changeInput":
//       return {
//         ...state,
//         input: action.payload,
//       };
//   }
// }
// export default function Test() {
//   const [state, dispatch] = useReducer(reducerFun, initialValue);

// import { useState } from "react";

//   return (
//     <>
//       <input
//         type="text"
//         onChange={(e) =>
//           dispatch({ type: "changeInput", payload: e.target.value })
//         }
//         value={state.input}
//       />
//       <ul>
//         {state.todos.map((todo, index) => {

//           <li key={index}>{todo}</li>;
//         })}
//       </ul>
//     </>
//   );
// }
// export default function Test() {
//     let count1 = 0;
//   const [details, setDetail] = useState({
//     name: "aishwarya",
//     age: 23,
//   });
//   const [input, setInput] = useState("name");
//   const [count, setCount] = useState(0);
//   function handleClick() {
//     setDetail({ ...details, name: "suraiya" });
//   }
//   function handleChange(e) {
//     setInput(e.target.value);
//   }
//   function handleIncr() {
//     setCount((count) => count + 1);
//     console.log(count);
//   }
//   return (
//     <>
//       <p>{count}</p>
//       <button onClick={handleIncr}>Incr</button>
//       <p>{details.name}</p>
//       <p>{details.age}</p>
//       <button onClick={handleClick}>click</button>
//       <input type="text" onChange={(e) => handleChange(e)} />
//       <p>{input}</p>
//       <ComponentA data={count1} />
//     </>
//   );
// }

// function ComponentA(props){
//     return(
//         <>
//         <p>{props.count1}</p>
//         </>
//     )

// }

import React, { useEffect, useState } from "react";

function Test() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    let mouseMovement = (e) => {
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener("mousemove", mouseMovement);
    console.log("listener added");
    return () => {
      window.removeEventListener("mousemove", mouseMovement);
      console.log("removed");
    };
  }, []);

  useEffect(() => {
    console.log("mounting");
    
    let timer = setInterval(() => {
      setSeconds((prev) => prev +1);
    }, 1000);

    return ()=>{
        clearInterval(timer)
    }
  }, []);

  return (
    <div
     
    >
      Mouse Position :{x},{y}
      <br />
      <br />
      Timer:{seconds}
    </div>
  );
}

export default Test;
