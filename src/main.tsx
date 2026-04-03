import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Clear stale finance data so new INR mock data loads
localStorage.removeItem("finance-transactions");

createRoot(document.getElementById("root")!).render(<App />);
