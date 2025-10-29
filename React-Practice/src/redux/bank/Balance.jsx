import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Balance = () => {
  const balance = useSelector((state) => state.balance);
  const message = useSelector((state) => state.message);
  console.log(balance);

  const dispatch = useDispatch();

  return (
    <div className=" bg-amber-200 h-40 w-sm container mx-auto my-auto ">
      <p className="border bg-amber-400 mb-4">Current Balance :{balance}</p>
      <div className="">
        <button
          onClick={() => dispatch({ type: "withdrawl", payload: 500 })}
          className="border p-2 bg-amber-500 mx-2"
        >
          Withdrawl
        </button>
        {message && <p style={{ color: "blue" }}>{message}</p>}

        <button
          onClick={() => dispatch({ type: "deposit", payload: 1000 })}
          className="border p-2 bg-amber-500 mx-2"
        >
          Deposit
        </button>
      </div>
    </div>
  );
};

export default Balance;
