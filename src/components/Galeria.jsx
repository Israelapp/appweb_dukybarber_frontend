import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { img, srcSet } from "../data/images";
import { SITE } from "../data/site";
import s from "./Galeria.module.css";

const FOTOS = [
  {
    nombre: "galeria-1",
    pie: "El local, en el centro de Peñafiel",
    alt: "Interior de la barbería Duky Barber con sillones y espejos",
  },
  {
    nombre: "galeria-2",
    pie: "Luz cálida y música buena",
    alt: "Detalle del interior de la barbería con iluminación cálida",
  },
  {
    nombre: "galeria-3",
    pie: "Sillón clásico, detalle moderno",
    alt: "Zona de trabajo de la barbería con espejo y herramientas",
  },
  {
    nombre: "galeria-4",
    pie: "Fade a máquina y tijera",
    alt: "Corte de pelo fade recién terminado en Duky Barber",
  },
  {
    nombre: "galeria-5",
    pie: "Tijera, textura y movimiento",
    alt: "Detalle de un corte de pelo a tijera",
  },
  {
    nombre: "galeria-6",
    pie: "Acabado y styling",
    alt: "Resultado final de un corte de pelo en la barbería",
  },
];

export default function Galeria() {
  const [abierta, setAbierta] = useState(null);
  const disparador = useRef(null);
  const cerrarRef = useRef(null);

  const cerrar = useCallback(() => {
    setAbierta(null);
    disparador.current?.focus?.();
  }, []);

  const mover = useCallback((paso) => {
    setAbierta((actual) => {
      if (actual === null) return actual;
      return (actual + paso + FOTOS.length) % FOTOS.length;
    });
  }, []);

  useEffect(() => {
    if (abierta === null) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cerrarRef.current?.focus();

    const alPulsar = (evento) => {
      if (evento.key === "Escape") cerrar();
      if (evento.key === "ArrowRight") mover(1);
      if (evento.key === "ArrowLeft") mover(-1);
    };

    window.addEventListener("keydown", alPulsar);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", alPulsar);
    };
  }, [abierta, cerrar, mover]);

  const foto = abierta === null ? null : FOTOS[abierta];

  return (
    <section id="galeria" className="section section--alt" aria-labelledby="galeria-titulo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Galería</p>
          <h2 id="galeria-titulo" className="title">
            El sitio, el <em>trabajo</em>
          </h2>
          <p className="lead">
            Sin filtros de más: así es la barbería y así salen los cortes.
          </p>
        </div>

        <div className={s.masonry}>
          {FOTOS.map((item, indice) => (
            <figure key={item.nombre} className={s.item}>
              <button
                type="button"
                className={s.boton}
                onClick={(evento) => {
                  disparador.current = evento.currentTarget;
                  setAbierta(indice);
                }}
                aria-label={`Ampliar foto: ${item.pie}`}
              >
                <img
                  src={img(item.nombre)}
                  srcSet={srcSet(item.nombre)}
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className={s.zoom} aria-hidden="true">
                  <Icon name="sparkle" size={18} />
                </span>
                <figcaption className={s.pie}>{item.pie}</figcaption>
              </button>
            </figure>
          ))}
        </div>

        <div className={s.cierre}>
          <a
            className="btn btn--outline btn--sm"
            href={SITE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="instagram" size={16} />
            Más cortes en Instagram
          </a>
        </div>
      </div>

      {foto && (
        <div
          className={s.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada: ${foto.pie}`}
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) cerrar();
          }}
        >
          <button
            ref={cerrarRef}
            type="button"
            className={s.cerrar}
            onClick={cerrar}
            aria-label="Cerrar galería"
          >
            <Icon name="close" size={22} />
          </button>

          <button
            type="button"
            className={`${s.flecha} ${s.izquierda}`}
            onClick={() => mover(-1)}
            aria-label="Foto anterior"
          >
            <Icon name="chevronLeft" size={24} />
          </button>

          <figure className={s.grande}>
            <img src={img(foto.nombre)} alt={foto.alt} />
            <figcaption>
              {foto.pie}
              <span>
                {(abierta ?? 0) + 1} / {FOTOS.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className={`${s.flecha} ${s.derecha}`}
            onClick={() => mover(1)}
            aria-label="Foto siguiente"
          >
            <Icon name="chevronRight" size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
