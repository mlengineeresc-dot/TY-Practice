import React, { useEffect, useState } from "react";
import { api } from "../axiosinstance";

const PutData = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState({
    name: "",
    email: "",
  });
  const [updateId, setUpdateId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const fetchData = async () => {
    const res = await api.get("/users");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []); 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (updateId) {
      await api.put(`/users/${updateId}`, input);
      setUpdateId(null);
    } else {
      await api.post("/users", input);
    }

    setInput({ name: "", email: "" });
    fetchData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/users/${id}`);
    fetchData();
  };

  const handleUpdate = (id) => {
    const userToEdit = data.find((user) => user.id === id);
    if (userToEdit) {
      setInput({ name: userToEdit.name, email: userToEdit.email });
      setUpdateId(id);
    }
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} autoComplete="off" className="mb-6">
        <input
          type="text"
          name="name"
          value={input.name}
          onChange={handleChange}
          className="border mr-2 p-1"
          placeholder="Enter name"
        />
        <input
          type="text"
          name="email"
          value={input.email}
          onChange={handleChange}
          className="border mr-2 p-1"
          placeholder="Enter email"
        />
        <button type="submit" className="border px-3 py-1">
          {updateId ? "Update" : "Submit"}
        </button>
      </form>

      {data.map((ele) => (
        <div key={ele.id} className="mb-4 border-b pb-2">
          <li>Id: {ele.id}</li>
          <li>Name: {ele.name}</li>
          <li>Email: {ele.email}</li>
          <button
            className="border px-2 text-red-500 mr-2"
            onClick={() => handleDelete(ele.id)}
          >
            Delete
          </button>
          <button
            className="border px-2 text-green-500"
            onClick={() => handleUpdate(ele.id)}
          >
            Update
          </button>
        </div>
      ))}
    </div>
  );
};

export default PutData;
