import { useEffect, useState } from "react";
import Icon from "./Icon";
import { NAV_LINKS, SITE, TEL_URL } from "../data/site";
import s from "./Navbar.module.css";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activo, setActivo] = useState("");

  useEffect(() => {
    const alScroll = () => setScrolled(window.scrollY > 16);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // Resalta el enlace de la sección visible.
  useEffect(() => {
    const secciones = NAV_LINKS.map((enlace) =>
      document.getElementById(enlace.href.slice(1)),
    ).filter(Boolean);

    if (!secciones.length || !("IntersectionObserver" in window)) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setActivo(`#${entrada.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    secciones.forEach((seccion) => observador.observe(seccion));
    return () => observador.disconnect();
  }, []);

  // Menú móvil: bloquea el scroll y cierra con Escape.
  useEffect(() => {
    if (!abierto) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alPulsar = (evento) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alPulsar);

    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", alPulsar);
    };
  }, [abierto]);

  // Si se pasa a escritorio con el menú abierto, se cierra.
  useEffect(() => {
    const consulta = window.matchMedia("(min-width: 901px)");
    const alCambiar = (evento) => {
      if (evento.matches) setAbierto(false);
    };
    consulta.addEventListener("change", alCambiar);
    return () => consulta.removeEventListener("change", alCambiar);
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className={`${s.header} ${scrolled ? s.scrolled : ""}`}>
        <div className={`container ${s.bar}`}>
          <a
            className={s.brand}
            href="#inicio"
            aria-label="Duky Barber, ir al inicio"
            onClick={() => setAbierto(false)}
          >
            <span className={s.mark} aria-hidden="true">
              D
            </span>
            <span className={s.brandText}>
              <strong>DUKY</strong>
              <em>BARBER</em>
            </span>
          </a>

          <nav className={s.nav} aria-label="Navegación principal">
            {NAV_LINKS.map((enlace) => (
              <a
                key={enlace.href}
                href={enlace.href}
                className={activo === enlace.href ? s.activo : undefined}
                aria-current={activo === enlace.href ? "location" : undefined}
              >
                {enlace.label}
              </a>
            ))}
          </nav>

          <div className={s.actions}>
            <a className={s.hours} href="#contacto">
              <Icon name="clock" size={15} />
              <span>{SITE.horarioCorto}</span>
            </a>

            <a className={`btn btn--gold btn--sm ${s.cta}`} href="#reserva">
              Reservar cita
            </a>

            <a
              className={s.phone}
              href={TEL_URL}
              aria-label={`Llamar al ${SITE.telefonoVisible}`}
            >
              <Icon name="phone" size={18} />
            </a>

            <button
              type="button"
              className={`${s.burger} ${abierto ? s.burgerOpen : ""}`}
              aria-expanded={abierto}
              aria-controls="menu-movil"
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setAbierto((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-movil"
        className={`${s.drawer} ${abierto ? s.drawerOpen : ""}`}
        inert={!abierto}
        aria-hidden={!abierto}
      >
        <nav className={s.drawerNav} aria-label="Menú móvil">
          {NAV_LINKS.map((enlace, indice) => (
            <a
              key={enlace.href}
              href={enlace.href}
              onClick={() => setAbierto(false)}
              style={{ transitionDelay: abierto ? `${80 + indice * 45}ms` : "0ms" }}
            >
              <span className={s.drawerIndex}>0{indice + 1}</span>
              {enlace.label}
              <Icon name="arrow" size={22} />
            </a>
          ))}
        </nav>

        <div className={s.drawerFoot}>
          <a className="btn btn--gold btn--block" href="#reserva" onClick={() => setAbierto(false)}>
            <Icon name="calendar" size={18} />
            Reservar cita
          </a>
          <a className={s.drawerTel} href={TEL_URL}>
            <Icon name="phone" size={18} />
            {SITE.telefonoVisible}
          </a>
          <p>
            <Icon name="clock" size={15} /> {SITE.horario}
          </p>
          <p>
            <Icon name="pin" size={15} /> {SITE.direccion}
          </p>
        </div>
      </div>

      {abierto && (
        <button
          type="button"
          className={s.backdrop}
          aria-label="Cerrar menú"
          onClick={() => setAbierto(false)}
          tabIndex={-1}
        />
      )}
    </>
  );
}
