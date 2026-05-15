import React, { useEffect, useState } from "react";
import axios from "axios";
//Foods (Food_Id (PK), Food_Name, Food _OwnerName)

function FoodTable() {
  const [foods, setFoods] = useState([]);

  const getFoods = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/foods`);
      setFoods(response.data.foods);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteFood = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/delete/${id}`);
      getFoods();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFoods();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">

      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Food List
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-gray-200 text-left">

              <th className="p-3">food_Id</th>
              <th className="p-3">food_Name</th>
               <th className="p-3">food_OwnerName</th>
              <th className="p-3">Action</th>

            </tr>
          </thead>

          <tbody>

            {foods.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No foods found
                </td>
              </tr>
            ) : (
              foods.map((food) => (
                <tr
                  key={food._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">
                    {food.food_Id}
                  </td>

                  <td className="p-3">
                    {food.food_Name}
                  </td>
                   <td className="p-3">
                    {food.food_OwnerName}
                  </td>

                  <td className="p-3 flex gap-3">

                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteFood(food._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default FoodTable;