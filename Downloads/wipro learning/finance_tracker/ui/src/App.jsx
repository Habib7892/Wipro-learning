import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./components/header/Header";
import Login from "./components/login/Login";
import Expense from "./components/expense/Expense";
import AddExpense from "./components/expense/AddExpense";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/expense" element={<Expense />}></Route>
        <Route path="/addexpense" element={<AddExpense />} />
      </Routes>
    </>
  );
}

export default App;
