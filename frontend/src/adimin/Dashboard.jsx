import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import FoodForm from "../adimin/FoodForm";
import FoodTable from "../adimin/FoodTable";


function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 ">
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-bold"> Dashboard</h2>
        <nav className="flex space-x-6">
          <NavLink to="/" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"}> Home </NavLink>
            <NavLink to="/about" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"}> About </NavLink>

          <NavLink to="/contact" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"} > Contact</NavLink>

          <NavLink to="/service" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"}> Service </NavLink>

          <NavLink to="/foods" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"}>Foods</NavLink>

          <NavLink to="/imports" className={({ isActive }) =>
              isActive ? "text-green-400 font-bold" : "hover:text-gray-300"}> Imports</NavLink>
              </nav>
              </header>
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Food Management
        </h1>
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <FoodForm />
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <FoodTable />
        </div>
        </main>
      <footer className="bg-black text-white text-center p-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Tuyisenge Gentille Dashboard. All rights reserved.
        </p>
      </footer>
      </div>
  );
}
export default Dashboard;