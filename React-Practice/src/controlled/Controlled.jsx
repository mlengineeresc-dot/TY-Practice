import React, { useState } from "react";

function Controlled() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  console.log("re-render");

  let handleNameChange = (e) => {
    setName(e.target.value);
  };
  let handleEmailChange = (e) => {
    setName(e.target.value);
  };
  return (
    <div>
      <form action="">
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          className="border"
          placeholder="Name here"
        />
        <br />
        <br />
        <input
          type="text"
          value={email}
          onChange={handleEmailChange}
          className="border"
          placeholder="email here"
        />
      </form>
<br />
      <p>NAME:{name}</p>
      <p>EMAIL:{email}</p>
    </div>
  );
}

export default Controlled;
