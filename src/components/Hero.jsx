import Icon from "./Icon";
import { SITE, GOOGLE_REVIEWS } from "../data/site";
import { img, srcSet, dims } from "../data/images";
import s from "./Hero.module.css";

const HERO = dims("hero");

export default function Hero() {
  return (
    <section id="inicio" className={s.hero} aria-labelledby="hero-titulo">
      <div className={s.bg} aria-hidden="true">
        <img
          src={img("hero")}
          srcSet={srcSet("hero")}
          sizes="100vw"
          width={HERO.width}
          height={HERO.height}
          alt=""
          fetchPriority="high"
        />
      </div>

      <div className={`container ${s.inner}`}>
        <p className={s.eyebrow}>
          <span className={s.dot} aria-hidden="true" />
          {SITE.claim}
        </p>

        <h1 id="hero-titulo" className={s.title}>
          Barbería con <em>carácter</em>
          <span>en Peñafiel</span>
        </h1>

        <p className={s.lead}>
          Fade, tijera y barba con acabado de barbería clásica. Reserva online en
          menos de un minuto y llega directo a la silla.
        </p>

        <div className={s.ctas}>
          <a className="btn btn--gold" href="#reserva">
            <Icon name="calendar" size={18} />
            Reservar cita
          </a>
          <a className="btn btn--outline" href="#servicios">
            Ver servicios y precios
          </a>
        </div>

        <ul className={s.meta}>
          <li>
            <Icon name="clock" size={17} />
            <span>
              <strong>{SITE.horarioCorto}</strong>
              Cita previa
            </span>
          </li>
          <li>
            <Icon name="pin" size={17} />
            <span>
              <strong>Peñafiel</strong>
              15 VA-220
            </span>
          </li>
          <li>
            <Icon name="shield" size={17} />
            <span>
              <strong>Sin sorpresas</strong>
              Precio antes de empezar
            </span>
          </li>
        </ul>

        {GOOGLE_REVIEWS && (
          <p className={s.rating}>
            <span className={s.stars} aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Icon key={i} name="star" size={15} fill="currentColor" />
              ))}
            </span>
            <strong>{GOOGLE_REVIEWS.nota}</strong> en Google ·{" "}
            {GOOGLE_REVIEWS.total} reseñas
          </p>
        )}
      </div>

      <div className={s.scroll} aria-hidden="true">
        <span />
        Desliza
      </div>
    </section>
  );
}
