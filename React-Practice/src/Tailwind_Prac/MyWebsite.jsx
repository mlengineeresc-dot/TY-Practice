import React from "react";

function MyWebsite() {
  return (
    <div className="bg-teal-100 min-h-screen flex flex-col ">
      <nav className="bg-teal-500 flex justify-between px-6 py-4 mb-4 text-teal-100">
        <p className="text-lg font-bold ">MyWebsite</p>
        <div className="flex gap-4">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      <div className="space-y-8 flex-grow">
        <section className="text-center">
          <h2 className="mb-4 text-xl font-semibold">Welcome </h2>
          <p>This is the main content area of the website.</p>
        </section>
        <section>
          <h2 className="text-center text-xl font-semibold">Features</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="bg-teal-400 rounded py-4 px-2">feature 1</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 2</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 3</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 1</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 2</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 3</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 1</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 2</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 3</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 1</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 2</div>
            <div className="bg-teal-400 rounded py-4 px-2">feature 3</div>
          </div>
        </section>
      </div>
      <div className="bg-teal-500 text-center text-sm text-teal-100 py-6 mt-4">
        &copy; 2025 MyWebsite.All Rights Reserved.
      </div>
    </div>
  );
}

export default MyWebsite;
