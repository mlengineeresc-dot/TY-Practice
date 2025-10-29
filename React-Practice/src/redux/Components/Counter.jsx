import { useSelector, useDispatch } from "react-redux";

const Counter = () => {
  const value = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div className="text-center w-sm " >
      <h2 className="bg-green-200">Count:{value}</h2>
      <button
        onClick={() => dispatch({ type: "incr" })}
        className="border bg-green-800 px-4 py-2 mx-2"
      >
        +
      </button>
      <button
        onClick={() => dispatch({ type: "decr" })}
        disabled={!value}
        className="border bg-green-800 px-4 py-2 mx-2"
      >
        -
      </button>
      <button
        onClick={() => dispatch({ type: "reset" })}
        className="border bg-green-800 px-4 py-2 mx-2"
      >
        reset
      </button>
    </div>
  );
};

export default Counter;
