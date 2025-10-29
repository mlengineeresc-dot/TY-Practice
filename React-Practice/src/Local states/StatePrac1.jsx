import React, { useState } from "react";
import Button from "./Button";

function StatePrac1() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(" ");
  const [toggle, setToggle] = useState(false);
  const [details, setDetails] = useState({
    userName: "",
    passWord: "",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        backgroundColor: "black",
      }}
    >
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
        <h2>Counter App</h2>
        <p>Count:{count}</p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button label="Increment" onClick={() => setCount(count + 1)} />
          <Button label="Decrement" onClick={() => setCount(count - 1)} />
          <Button label="Reset" onClick={() => setCount(0)} />
        </div>
      </div>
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
        <h2>Form Inputs</h2>
        <input
          type="text"
          size={30}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <p>Input Entered: {input}</p>
      </div>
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
          label="Click to see Message"
          onClick={() => setToggle(!toggle)}
        />
        {toggle && (
          <p style={{ color: "white", fontSize: "20px" }}>
            Learning to handle local State
          </p>
        )}
      </div>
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
        <h2>User Details using Object</h2>
        <input
          type="text"
          placeholder="UserName"
          value={details.userName}
          onChange={(e) => setDetails({ ...details, userName: e.target.value })}
        />
        <input
          type="text"
          placeholder="Password"
          value={details.passWord}
          onChange={(e) => setDetails({ ...details, passWord: e.target.value })}
        />
        <p>UserName:{details.userName}</p>
        <p>Password:{details.passWord}</p>
      </div>
    </div>
  );
}

export default StatePrac1;
