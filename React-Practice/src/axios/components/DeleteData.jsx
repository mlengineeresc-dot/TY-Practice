import React, { useEffect, useState } from "react";
import { api } from "../axiosinstance";

const DeleteData = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState({
    name: "",
    email: "",
  });

  let handleChange = (e) => {
    const { value, name } = e.target;
    setInput({ ...input, [name]: value });
    console.log(input);
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    const res = api.post("/users", input);
  };

  const fetchData = async () => {
    const res = await api.get("/users");
    setData(res.data);
  };
  useEffect(() => {
    fetchData();
  }, [data]);
  let handleDelete = (id) => {
    let res = api.delete(`/users/${id}`);
    console.log(res);
  };
  return (
    <div>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          name="name"
          onChange={(e) => handleChange(e)}
          className="border"
        />
        <input
          type="text"
          name="email"
          onChange={(e) => handleChange(e)}
          className="border"
        />
        <button type="submit" className="border mb-6">submit</button>
      </form>

      {data.map((ele) => {
        return (
          <div className="mb-4" >
            <li key={ele.id} >
             Id: {ele.id}
              <button className=" border px-2 text-red-400" onClick={() => handleDelete(ele.id)}>
                delete
              </button>
            </li>
            <li>Name:{ele.name}</li>
            <li>Email:{ele.email}</li>
          </div>
        );
      })}
    </div>
  );
};

export default DeleteData;
