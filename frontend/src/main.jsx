import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* <TransactionForm
      onCreate={(data) => {
        console.log("Submitted:", data);
        return true;
      }}
    /> */}
  </StrictMode>,
);
