import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const contenedor = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// En producción el HTML viene prerenderizado: hidratamos para conservar el
// contenido visible y el SEO. En desarrollo se monta desde cero.
if (contenedor.hasChildNodes()) {
  hydrateRoot(contenedor, app);
} else {
  createRoot(contenedor).render(app);
}
