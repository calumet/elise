import React from "react";
import { createRoot, type Root } from "react-dom/client";

import "./index.css";
import App from "./App";

const container = document.getElementById("root") as HTMLElement & { __reactRoot?: Root };
const root = (container.__reactRoot ??= createRoot(container));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
