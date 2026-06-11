import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BookCard } from "./Components/BookCard.jsx";
import { BookList } from "./Components/BookList.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    <BookList />
    <BookCard />
  </React.StrictMode>
);
reportWebVitals();
