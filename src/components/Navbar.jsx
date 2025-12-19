import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-blue-400 text-white">
     
      <h1 className="text-2xl font-bold">Mediaid Insarance</h1>

      {/* Navigation Links */}
      <ul className="flex items-center space-x-8 text-sm font-medium">
        <li className="cursor-pointer hover:text-yellow-400 transition">
          Health Insurance
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition">
          Claims
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition">
          Renew Policy
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition">
          Network Hospitals
        </li>

        {/* Login Button */}
        <li className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition">
          Login
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
