import React, { useState } from "react";
import axios from "axios";

function FoodForm() {
  const [food_Id, setFood_Id] = useState("");
  const [food_Name, setFood_Name] = useState("");
  const [food_OwnerName, setFood_OwnerName] = useState("");

  const saveFood = async () => {
    try {
      await axios.post(`http://localhost:4000/addfood`, {
        food_Id,
        food_Name,
        food_OwnerName,

      });

      alert("Food Added");

     
      setFood_Id("");
      setFood_Name("");
      setFood_OwnerName("");
    } catch (error) {
      console.log(error);
      alert("Error adding food");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md">

      <h2 className="text-xl font-bold mb-4 text-gray-800">Add Food</h2>
      <input type="number" placeholder="Food _Id" value={food_Id} onChange={(e) => setFood_Id(e.target.value)}
        className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"/>
        <input type="text" placeholder="food_Name" value={food_Name} onChange={(e) => setFood_Name(e.target.value)}
        className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"/>
       <input type="text" placeholder="food_OwnerName" value={food_Name}
        onChange={(e) => setFood_OwnerName(e.target.value)}
        className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button onClick={saveFood}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition">
        Save Food
      </button>

    </div>
  );
}

export default FoodForm;