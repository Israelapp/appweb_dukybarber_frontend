import Icon from "./Icon";
import { SITE, MAPS_URL, MAPS_EMBED_URL, TEL_URL } from "../data/site";
import s from "./Contacto.module.css";

const FAQ = [
  {
    pregunta: "¿Hace falta cita previa?",
    respuesta:
      "Recomendamos reservar online para no esperar, pero si tienes un hueco cerca puedes acercarte y te atendemos según disponibilidad.",
  },
  {
    pregunta: "¿Puedo cambiar o cancelar la cita?",
    respuesta:
      "Sí. Llámanos o escríbenos con la mayor antelación posible y buscamos otro hueco que te venga mejor.",
  },
  {
    pregunta: "¿Cortáis el pelo a niños?",
    respuesta:
      "Claro. Hacemos cortes infantiles con la misma paciencia y el mismo cuidado que el resto de servicios.",
  },
  {
    pregunta: "¿Cómo se paga?",
    respuesta:
      "Puedes pagar en efectivo o con tarjeta al terminar el servicio. El precio se confirma antes de empezar.",
  },
];

export default function Contacto() {
  return (
    <section id="contacto" className="section section--alt" aria-labelledby="contacto-titulo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Contacto</p>
          <h2 id="contacto-titulo" className="title">
            Estamos <em>aquí</em>
          </h2>
          <p className="lead">
            En pleno Peñafiel, con aparcamiento cerca y a un paso del centro.
          </p>
        </div>

        <div className={s.grid}>
          <div className={s.info}>
            <ul className={s.datos}>
              <li>
                <span className={s.icono}>
                  <Icon name="pin" size={19} />
                </span>
                <div>
                  <p className={s.etiqueta}>Dirección</p>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    {SITE.direccion}
                  </a>
                </div>
              </li>
              <li>
                <span className={s.icono}>
                  <Icon name="phone" size={19} />
                </span>
                <div>
                  <p className={s.etiqueta}>Teléfono</p>
                  <a href={TEL_URL}>{SITE.telefonoVisible}</a>
                </div>
              </li>
              <li>
                <span className={s.icono}>
                  <Icon name="clock" size={19} />
                </span>
                <div>
                  <p className={s.etiqueta}>Horario</p>
                  <p>{SITE.horario}</p>
                  <p className={s.suave}>Domingo cerrado</p>
                </div>
              </li>
              <li>
                <span className={s.icono}>
                  <Icon name="mail" size={19} />
                </span>
                <div>
                  <p className={s.etiqueta}>Email</p>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
            </ul>

            <div className={s.acciones}>
              <a className="btn btn--gold" href="#reserva">
                <Icon name="calendar" size={17} />
                Reservar cita
              </a>
              <a
                className="btn btn--outline"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="pin" size={17} />
                Cómo llegar
              </a>
            </div>

            <div className={s.socials}>
              <span>Síguenos</span>
              <a
                href={SITE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Duky Barber"
              >
                <Icon name="instagram" size={18} />
              </a>
              <a
                href={SITE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Duky Barber"
              >
                <Icon name="facebook" size={18} />
              </a>
              <a
                href={SITE.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de Duky Barber"
              >
                <Icon name="tiktok" size={18} />
              </a>
            </div>
          </div>

          <div className={s.mapa}>
            <iframe
              title="Ubicación de Duky Barber en Google Maps"
              src={MAPS_EMBED_URL}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className={s.mapaEnlace}
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en Google Maps
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>

        <div className={s.faq}>
          <h3 className={s.faqTitulo}>Preguntas frecuentes</h3>
          <div className={s.faqLista}>
            {FAQ.map((item) => (
              <details key={item.pregunta}>
                <summary>
                  {item.pregunta}
                  <span aria-hidden="true" />
                </summary>
                <p>{item.respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
