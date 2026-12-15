import { createContext, useContext } from "react";

// Contexto mínimo para que las tarjetas de servicio puedan preseleccionar
// el servicio en el formulario de reserva sin pasar props por medio árbol.
export const BookingContext = createContext(null);

export function useBooking() {
  const contexto = useContext(BookingContext);
  if (!contexto) throw new Error("useBooking debe usarse dentro de <BookingProvider>");
  return contexto;
}

/** Lleva al usuario al formulario respetando "prefers-reduced-motion". */
export function irAReserva(servicioId) {
  if (typeof document === "undefined") return;
  const reducido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("reserva")
    ?.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "start" });
  if (!servicioId) return;
  // El foco ayuda a lectores de pantalla y a la navegación con teclado.
  window.setTimeout(
    () => document.getElementById("reserva-titulo")?.focus?.({ preventScroll: true }),
    reducido ? 0 : 650,
  );
}
