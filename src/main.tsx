import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* HashRouter = deep links work on GitHub Pages without server rewrites */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
