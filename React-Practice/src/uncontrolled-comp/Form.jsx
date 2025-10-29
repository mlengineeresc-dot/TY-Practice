import React, { useRef } from "react";

function Form() {
    
  let emailRef = useRef();
  let passwordRef = useRef();
console.log("render");

  let handleSubmit = (e) => {
    e.preventDefault()
    
    
    console.log(emailRef.current.value);
        console.log(passwordRef.current.value);

  }

  return (
    <div>
      <h3 className="pt-6">Login Form</h3>
      <br />
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="email" className="pr-10">
          Email:
        </label>
        <input
          type="email"
          name="email"
          id="email"
          className="border "
          ref={emailRef}
        />
        <br />
        <br />
        <label htmlFor="password" className="pr-3">
          Password:
        </label>
        <input
          type="password"
          name="password"
          id="password"
          className="border"
          ref={passwordRef}
        />
        <br />
        <button type="submit" className="border m-8 bg-amber-200 p-2">
          Submit
        </button>
      </form>
    </div>
  );

}
export default Form;
