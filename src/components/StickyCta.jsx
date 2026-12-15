import { useEffect, useState } from "react";
import Icon from "./Icon";
import { TEL_URL } from "../data/site";
import s from "./StickyCta.module.css";

export default function StickyCta() {
  const [pasado, setPasado] = useState(false);
  const [enReserva, setEnReserva] = useState(false);

  useEffect(() => {
    const alScroll = () => setPasado(window.scrollY > 480);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // Oculta la barra cuando el formulario de reserva ya está en pantalla.
  useEffect(() => {
    const seccion = document.getElementById("reserva");
    if (!seccion || !("IntersectionObserver" in window)) return;

    const observador = new IntersectionObserver(
      ([entrada]) => setEnReserva(entrada.isIntersecting),
      { threshold: 0.15 },
    );

    observador.observe(seccion);
    return () => observador.disconnect();
  }, []);

  const visible = pasado && !enReserva;

  return (
    <div className={`${s.bar} ${visible ? s.visible : ""}`} aria-hidden={!visible}>
      <a className={`btn btn--gold ${s.cta}`} href="#reserva">
        <Icon name="calendar" size={17} />
        Reservar cita
      </a>
      <a className={s.llamar} href={TEL_URL} aria-label="Llamar a Duky Barber">
        <Icon name="phone" size={19} />
      </a>
    </div>
  );
}
