import { useMemo, useState } from "react";
import Icon from "./Icon";
import { SERVICIOS, CATEGORIAS } from "../data/servicios";
import { img, srcSet, dims } from "../data/images";
import { duracionLegible } from "../lib/fechas";
import { useBooking, irAReserva } from "../lib/booking";
import s from "./Servicios.module.css";

export default function Servicios() {
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const { setServicioId } = useBooking();

  const lista = useMemo(
    () =>
      categoria === "Todos"
        ? SERVICIOS
        : SERVICIOS.filter((servicio) => servicio.categoria === categoria),
    [categoria],
  );

  const elegir = (id) => {
    setServicioId(id);
    irAReserva(id);
  };

  return (
    <section id="servicios" className="section" aria-labelledby="servicios-titulo">
      <div className="container">
        <div className={s.head}>
          <div>
            <p className="eyebrow">Servicios</p>
            <h2 id="servicios-titulo" className="title">
              Precios claros, <em>sin sorpresas</em>
            </h2>
            <p className="lead">
              Cada servicio incluye asesoramiento, lavado y acabado. Te confirmamos
              el importe antes de empezar.
            </p>
          </div>

          <div className={s.filtros} role="tablist" aria-label="Filtrar servicios">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoria === cat}
                className={`${s.chip} ${categoria === cat ? s.chipActivo : ""}`}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={s.grid}>
          {lista.map((servicio) => {
            const medidas = dims(servicio.image);
            return (
            <article key={servicio.id} className={s.card}>
              <div className={s.media}>
                <img
                  src={img(servicio.image)}
                  srcSet={srcSet(servicio.image)}
                  sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 340px"
                  width={medidas.width}
                  height={medidas.height}
                  alt={`${servicio.title} en Duky Barber`}
                  loading="lazy"
                  decoding="async"
                />
                {servicio.tag && <span className={s.tag}>{servicio.tag}</span>}
              </div>

              <div className={s.body}>
                <p className={s.cat}>{servicio.categoria}</p>
                <div className={s.top}>
                  <h3>{servicio.title}</h3>
                  <p className={s.precio}>
                    {servicio.desde && <span>desde</span>}
                    <strong>{servicio.precio}</strong>
                  </p>
                </div>
                <p className={s.desc}>{servicio.description}</p>

                <div className={s.foot}>
                  <span className={s.duracion}>
                    <Icon name="clock" size={14} />
                    {duracionLegible(servicio.duracion)}
                  </span>
                  <button
                    type="button"
                    className={s.reservar}
                    onClick={() => elegir(servicio.id)}
                  >
                    Reservar
                    <Icon name="arrow" size={16} />
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>

        <p className={s.nota}>
          <Icon name="sparkle" size={15} />
          ¿No sabes qué elegir? Reserva el servicio completo y lo ajustamos contigo
          en la silla.
        </p>
      </div>
    </section>
  );
}
