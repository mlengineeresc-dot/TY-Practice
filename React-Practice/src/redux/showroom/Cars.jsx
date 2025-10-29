import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function Cars() {
  const [count, setCount] = useState(0);
  const maruti = useSelector((state) => state.maruti);
  console.log(maruti);

  const jeep = useSelector((state) => state.jeep);
  console.log(jeep);

  const skoda = useSelector((state) => state.skoda);
  console.log(skoda);

  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { value } = e.target;
    // console.log(value);

    setCount(value);
  };
  return (
    <div className="flex ">
      <h2 className="">Cars present in Showroom</h2>
      <div>
        <img
          className="h-50 w-80"
          src="https://imgd.aeplcdn.com/664x374/n/cw/ec/159099/swift-exterior-right-front-three-quarter-31.png?isig=0&q=80"
          alt=""
        />
        <p>
          Maruti cars: <b> {maruti}</b>
        </p>
        <input
          type="text"
          onChange={(e) => handleChange(e)}
          className="border"
        />
        <button
          onClick={() => dispatch({ type: "maruti", count })}
          className="border px-2"
        >
          Buy
        </button>
      </div>
      <div>
        <img
          className="h-50 w-80"
          src=" https://imgd.aeplcdn.com/1920x1080/n/cw/ec/47051/compass-exterior-right-front-three-quarter-83.jpeg?isig=0&q=80&q=80"
          alt=""
        />
        <p>
          Jeep cars: <b>{jeep}</b>
        </p>
        <input
          type="text"
          onChange={(e) => handleChange(e)}
          className="border"
        />

        <button
          onClick={() => dispatch({ type: "jeep", count })}
          className="border px-2"
        >
          Buy
        </button>
      </div>
      <div>
        <img
          className="h-50 w-90"
          src="https://cdn.skoda-auto.com/images/external/7d2b4045f16438a8d6c1a7800b279a57/RangeFilterModule/81a8165a22bee5eb170c68a4dc8020dcf6f6b7c6eca1bf421d5417e6ff59a402/Default_bp1920_1.webp"
          alt=""
        />
        <p>
          Skoda cars: <b>{skoda}</b>{" "}
        </p>
        <input
          type="text"
          onChange={(e) => handleChange(e)}
          className="border"
        />

        <button
          onClick={() => dispatch({ type: "skoda", count })}
          className="border px-2"
        >
          Buy
        </button>
      </div>
    </div>
  );
}

export default Cars;
