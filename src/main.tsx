import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "leaflet/dist/leaflet.css"; // stile della mini-mappa (prima del nostro CSS)
import "./index.css";

// Punto di ingresso dell'app: monta React e attiva il router.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
