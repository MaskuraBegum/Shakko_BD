import { createRoot } from "react-dom/client";
import App from "./App";
import Countdown from "./components/Countdown";
import { CONFIG } from "./config";
import "./utils/sparks";
import "./index.css";

createRoot(document.getElementById("root")).render(
  CONFIG.lockUntilBirthday ? <Countdown /> : <App />
);
