import { renderToString } from "react-dom/server";
import App from "./App.jsx";

/** Renderiza la app completa a HTML para inyectarlo en el index de producción. */
export function render() {
  return renderToString(<App />);
}
