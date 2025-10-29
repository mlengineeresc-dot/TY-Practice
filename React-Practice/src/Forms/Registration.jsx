import React from "react";

function Registration() {
  return (
    <div>
      <form action="">
        <h2>Registration Form</h2>

        <div className="">
          <label htmlFor="fname">First Name</label>
          <input type="text" className="border" />
       
       
          <label htmlFor="lname">Last Name</label>
          <input type="text" className="border" />
     
          <label htmlFor="bdy">Birthday</label>
          <input type="text" className="border" />
          
          <label htmlFor="gen">Gender</label>
          <input type="radio" name="" id="" />
          <input type="radio" name="" id="" />
          <label htmlFor="email">Email</label>
          <input type="email" name="" id="" className="border" />
          <label htmlFor="ph_no">Phone Number</label>
          <input type="text" className="border" />
          <label htmlFor="subject">Subject</label>
          <select name="" id="">
            <option value="">Choose option</option>
          </select>
          <button>Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Registration;
