import Icon from "./Icon";
import { NAV_LINKS, SITE, TEL_URL, MAPS_URL } from "../data/site";
import { SERVICIOS } from "../data/servicios";
import s from "./Footer.module.css";

export default function Footer() {
  // Año fijo para que la hidratación coincida con el HTML prerenderizado.
  // Actualízalo cada enero (o pásalo como variable de build).
  const anio = 2026;

  return (
    <footer className={s.footer}>
      <div className={`container ${s.grid}`}>
        <div className={s.brand}>
          <a className={s.logo} href="#inicio">
            <span className={s.mark} aria-hidden="true">
              D
            </span>
            <span className={s.logoTexto}>
              <strong>DUKY</strong>
              <em>BARBER</em>
            </span>
          </a>
          <p className={s.claim}>
            Barbería profesional desde 2018. Estilo, precisión y confianza en el
            centro de Peñafiel.
          </p>
          <div className={s.socials}>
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

        <nav className={s.col} aria-label="Enlaces del pie">
          <p className={s.titulo}>Explora</p>
          <ul>
            {NAV_LINKS.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href}>{enlace.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.col}>
          <p className={s.titulo}>Servicios</p>
          <ul>
            {SERVICIOS.map((servicio) => (
              <li key={servicio.id}>
                <a href="#servicios">{servicio.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.col}>
          <p className={s.titulo}>Ven a vernos</p>
          <ul className={s.contacto}>
            <li>
              <Icon name="pin" size={15} />
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                {SITE.direccion}
              </a>
            </li>
            <li>
              <Icon name="phone" size={15} />
              <a href={TEL_URL}>{SITE.telefonoVisible}</a>
            </li>
            <li>
              <Icon name="clock" size={15} />
              <span>{SITE.horario}</span>
            </li>
            <li>
              <Icon name="mail" size={15} />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${s.legal}`}>
        <details id="privacidad" className={s.privacidad}>
          <summary>Política de privacidad</summary>
          <div className={s.privacidadTexto}>
            <p>
              <strong>Responsable:</strong> Duky Barber, {SITE.direccion}. Email de
              contacto: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
            <p>
              <strong>Finalidad:</strong> tus datos (nombre, email, teléfono y
              servicio) se usan únicamente para gestionar la reserva y enviarte la
              confirmación o los avisos relacionados con la cita.
            </p>
            <p>
              <strong>Legitimación:</strong> consentimiento al enviar el formulario
              y ejecución de la relación contractual del servicio.
            </p>
            <p>
              <strong>Conservación:</strong> durante el tiempo necesario para la
              cita y, después, durante los plazos legales aplicables.
            </p>
            <p>
              <strong>Destinatarios:</strong> no se ceden datos a terceros salvo los
              proveedores técnicos imprescindibles (alojamiento web y envío de
              correo), que actúan como encargados del tratamiento.
            </p>
            <p>
              <strong>Derechos:</strong> puedes ejercer tus derechos de acceso,
              rectificación, supresión, oposición, limitación y portabilidad
              escribiendo a <a href={`mailto:${SITE.email}`}>{SITE.email}</a> o
              llamando al {SITE.telefonoVisible}.
            </p>
            <p>
              <strong>Cookies:</strong> esta web no utiliza cookies de publicidad ni
              de seguimiento. Solo se usan las necesarias para el funcionamiento
              técnico del sitio.
            </p>
          </div>
        </details>

        <div className={s.bottom}>
          <p>
            © {anio} {SITE.nombre} · Todos los derechos reservados
          </p>
          <a href="#inicio" className={s.arriba}>
            Volver arriba
            <Icon name="arrowUp" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
