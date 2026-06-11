import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import SayHello from "./Component/Hello.tsx";
import Header from "./Component/header.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App />
    <SayHello /> */}
    <Header />
  </StrictMode>
);
