import { useMemo, useState } from "react";
import { BookingContext } from "../lib/booking";

export default function BookingProvider({ children }) {
  const [servicioId, setServicioId] = useState(null);
  const value = useMemo(() => ({ servicioId, setServicioId }), [servicioId]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
