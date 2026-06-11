import { Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./components/Login";
import TodoList from "./components/TodoList";
import Header from "./components/Header";
import Login1 from "./components/Login1";

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* <Route path="/" element={<Login />} /> */}
        <Route path="/" element={<Login1 />} />
        <Route path="/TodoList" element={<TodoList />} />
      </Routes>
    </>
  );
}

export default App;
