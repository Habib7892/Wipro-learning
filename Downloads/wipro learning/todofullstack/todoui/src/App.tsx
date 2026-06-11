import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Todos from "./components/Todos";
import Login from "./components/Login";
import AddTodo from "./components/AddTodo";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/todo" element={<Todos />} />
        <Route path="/addtodo" element={<AddTodo />} />
      </Routes>
    </>
  );
}

export default App;
