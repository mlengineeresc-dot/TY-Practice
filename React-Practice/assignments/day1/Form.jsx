import React, { useState } from "react";
import axios from "axios";
function Form() {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:6002/posts", formData);
      setMessage(" Post submitted successfully!");
      setFormData({ title: "", body: "" });
    } catch (error) {
      setMessage("Failed to submit post");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center mt-5">
      <h2 className="text-lg font-bold mb-3">Create New Post</h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 w-[300px] p-4 border rounded-lg"
      >
        <input
          type="text"
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
          className="border px-2 py-1 rounded"
          required
        />
        <textarea
          name="body"
          placeholder="Enter body"
          value={formData.body}
          onChange={handleChange}
          className="border px-2 py-1 rounded"
          rows="4"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded py-1 hover:bg-blue-600"
        >
          Submit
        </button>
      </form>

      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}

export default Form;
