import React from "react";

const Navbar = () => {
  return (
    <nav>
      <div className="bar bg-blue-500 m-2 px-6 py-3 flex justify-between font-medium ">
        <div className="logo text-white">Focus-List</div>
        <ul className="flex gap-5">
          <li className="text-white">Home</li>
          <li className="text-white">Your tasks</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar