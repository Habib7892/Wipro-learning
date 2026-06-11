import Header from "./Components/Header";
import Login from "./Components/Login";
import AddProduct from "./Components/addProduct";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/addProduct" element={<AddProduct />} />
      </Routes>
    </div>
  );
}

export default App;
