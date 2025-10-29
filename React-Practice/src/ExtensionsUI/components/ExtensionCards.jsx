import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

function ExtensionCards() {
  const logos = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  const [data, setData] = useState(logos);
  const [filteredData, setFilteredData] = useState(logos);


  let handleActive=()=>{
      const filteredActive = filteredData.filter(
        (ele) => ele.isActive === true
      );
      setData(filteredActive);

  }

  let handleInactive=()=>{
    const filteredInActive = filteredData.filter(
      (ele) => ele.isActive === false
    );
    setData(filteredInActive);
  }
  let handleAll=()=>{
    setData(logos)
  }

  if (!data) return <p>No data!</p>;

  const toggleSwitch = (index) => {
    const updated = data.map((item, i) =>
      i === index ? { ...item, isActive: !item.isActive } : item
    );
    setData(updated);
  };

  return (
    <>
      <div className="flex justify-between w-[80%]  mt-6 py-2">
        <div>
          <h1 className="text-amber-50 font-bold font-noto ">
            <strong>Extensions List</strong>
          </h1>
        </div>
        <div className="flex justify-between text-amber-50 gap-1.5">
          <button
            className="px-3 py-1 border-1 rounded-xl bg-amber-500 cursor-pointer" onClick={handleAll}
           
          >
            All
          </button>
          <button
            className="px-2 py-1 border-1 rounded-xl cursor-pointer"
            onClick={handleActive}
          >
            Active
          </button>
          <button className="px-2 py-1 border-1 rounded-xl cursor-pointer" onClick={handleInactive}>
            Inactive
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 justify-center gap-4 w-[80%]">
        {data.map((ele, index) => (
          <div
            key={index}
            className={`rounded-xl h-40 flex flex-col justify-between p-3 ${
              theme === "dark"
                ? "bg-gray-800 text-white "
                : "bg-gray-100 text-black border-2"
            }`}
          >
            <div className="flex gap-2">
              <img src={ele.logo} alt="img broken" />
              <div>
                <h2>
                  <b>{ele.name}</b>
                </h2>
                <p>{ele.description}</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="border rounded-xl py-1 px-2 cursor-pointer ">
                Remove
              </button>

              {/* Toggle Switch */}
              <div
                onClick={() => toggleSwitch(index)}
                className={`w-10 h-5 rounded-xl flex items-center px-1 cursor-pointer transition-all duration-300 ${
                  ele.isActive ? "bg-orange-400" : "bg-gray-500"
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-all duration-300 ${
                    ele.isActive ? "translate-x-5" : "translate-x-0"
                  }`}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default ExtensionCards;

// import React, { useContext } from "react";
// import { UserContext } from "../context/UserContext";

// function ExtensionCards() {
//   let logos = useContext(UserContext);
//   console.log(logos);
//   if (!logos) return <p>No data!</p>;

//   return (
//     <div className="grid grid-cols-3 justify-center  gap-4 w-[80%] ">
//       {logos.map((ele) => {
//         return (
//           <div className="bg-gray-600 rounded-xl h-40 flex flex-col justify-between p-3">
//             <div className="flex gap-2">
//               <img src={ele.logo} alt="img broken" />
//               <div>
//                 <h2>
//                   <b>{ele.name}</b>
//                 </h2>
//                 <p>{ele.description}</p>
//               </div>
//             </div>
//             <div className="flex justify-between">
//               <button>Remove</button>
//               <div className="w-10 h-5 bg-amber-600 rounded-xl ">
//                 <div className="rounded-full bg-amber-100 w-5 h-5"></div>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default ExtensionCards;
