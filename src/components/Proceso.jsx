import Icon from "./Icon";
import s from "./Proceso.module.css";

const PASOS = [
  {
    icon: "scissors",
    titulo: "Elige tu servicio",
    texto:
      "Corte, barba o el pack completo. Cada tarjeta indica el precio y el tiempo que reservamos para ti.",
  },
  {
    icon: "calendar",
    titulo: "Reserva tu hora",
    texto:
      "Selecciona día y hora entre los huecos libres. Recibirás la confirmación por email al momento.",
  },
  {
    icon: "check",
    titulo: "Ven y disfruta",
    texto:
      "Llega unos minutos antes, siéntate y déjate aconsejar. Sin prisas y sin esperas.",
  },
];

export default function Proceso() {
  return (
    <section className={s.section} aria-labelledby="proceso-titulo">
      <div className={`container ${s.grid}`}>
        <div className={s.intro}>
          <p className="eyebrow">Cómo funciona</p>
          <h2 id="proceso-titulo" className="title">
            Fácil, rápido, <em>sin esperas</em>
          </h2>
          <p className="lead">
            Reservar es cosa de un minuto. Tú eliges cuándo; nosotros nos ocupamos
            del resto.
          </p>

          <a className="btn btn--gold" href="#reserva">
            <Icon name="calendar" size={18} />
            Reservar ahora
          </a>
        </div>

        <ol className={s.pasos}>
          {PASOS.map((paso, indice) => (
            <li key={paso.titulo}>
              <span className={s.numero} aria-hidden="true">
                0{indice + 1}
              </span>
              <span className={s.icono}>
                <Icon name={paso.icon} size={22} />
              </span>
              <div>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="container">
        <blockquote className={s.cita}>
          <Icon name="sparkle" size={20} />
          <p>
            Un buen corte no se improvisa: se escucha, se mide y se remata. Ese es
            el trabajo.
          </p>
          <cite>— Duky Barber, Peñafiel</cite>
        </blockquote>
      </div>
    </section>
  );
}
