import React, { useState } from "react";
import { api } from "../axiosinstance";

const PostData = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({
      ...input,
      [name]: value,
    })
    console.log(input);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true)
    const response = api.post("users", input);
    setLoading(false)
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          onChange={(e) => handleChange(e)}
          className="border"
        />
        <input
          type="email"
          name="email"
          onChange={(e) => handleChange(e)}
          className="border"
        />
        <button type="submit">{loading ? "submitting..." : "submit"}</button>
      </form>
    </div>
  );
};

export default PostData;
