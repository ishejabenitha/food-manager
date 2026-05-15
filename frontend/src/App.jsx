import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./adimin/Dashboard";
import FoodForm from "./adimin/FoodForm";
import FoodTable from "./adimin/FoodTable";
function App() {
  return (
    <BrowserRouter>
      <Routes>

       
      <Route path="/" element={<Dashboard />} />
        <Route path="/" element={<FoodForm/>}/>
       <Route path="/" element={<FoodTable/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;