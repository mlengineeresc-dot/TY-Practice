import React, { useEffect, useState } from "react";
import { api } from "../axiosinstance";

function GetData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function FetchData() {
    setLoading(true);
    const res = await api.get("/users");
    console.log(res);

    try {
      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  }
  useEffect(() => {
    FetchData();
  }, []);

  return (
    <div>
      {loading ? (
        <p>Loading</p>
      ) : (
        data.map((i) => (
          <>
            <li key={i.id}>Id:{i.id}</li>
            <li>Name: {i.name}</li>
            <li>Email:{i.email}</li>
          </>
        ))
      )}
    </div>
  );
}

export default GetData;
