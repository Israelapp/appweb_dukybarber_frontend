import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { SERVICIOS } from "../data/servicios";
import { SITE, TEL_URL } from "../data/site";
import { getSlots, crearReserva } from "../lib/api";
import { descargarICS } from "../lib/ics";
import {
  duracionLegible,
  diaLargo,
  diaCorto,
  fechaHoraLarga,
  hoyISO,
  proximosDias,
  sumarDias,
} from "../lib/fechas";
import { useBooking } from "../lib/booking";
import s from "./Reserva.module.css";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/;
const TEL_RE = /^(\+34|0034)?[6789]\d{8}$/;

const PASOS = ["Servicio", "Fecha y hora", "Tus datos"];
const DATOS_VACIOS = { nombre: "", email: "", telefono: "", website: "" };

export default function Reserva() {
  const { servicioId, setServicioId } = useBooking();

  const [paso, setPaso] = useState(1);
  const [servicio, setServicio] = useState(null);
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [slots, setSlots] = useState([]);
  const [cargandoSlots, setCargandoSlots] = useState(false);
  const [errorSlots, setErrorSlots] = useState(null);
  const [recarga, setRecarga] = useState(0);

  const [datos, setDatos] = useState(DATOS_VACIOS);
  const [consent, setConsent] = useState(false);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [reserva, setReserva] = useState(null);

  const [hoy, setHoy] = useState("");
  const tarjetaRef = useRef(null);
  const tituloPasoRef = useRef(null);

  // ── Fechas límite: se calculan en el cliente para no desajustar la hidratación.
  useEffect(() => setHoy(hoyISO()), []);
  const maxFecha = hoy ? sumarDias(hoy, 90) : undefined;
  const atajos = useMemo(() => (hoy ? proximosDias(8) : []), [hoy]);

  // ── Preselección desde las tarjetas de servicio.
  useEffect(() => {
    if (!servicioId) return;
    const encontrado = SERVICIOS.find((item) => item.id === servicioId);
    if (!encontrado) return;
    setServicio(encontrado);
    setReserva(null);
    setPaso(1);
  }, [servicioId]);

  // ── Huecos disponibles cada vez que cambia el día, el servicio o la recarga.
  useEffect(() => {
    if (!fecha) {
      setSlots([]);
      setCargandoSlots(false);
      return;
    }

    let cancelado = false;
    setCargandoSlots(true);
    setErrorSlots(null);
    setHora("");

    getSlots(fecha, servicio?.id)
      .then((data) => {
        if (!cancelado) setSlots(Array.isArray(data?.slots) ? data.slots : []);
      })
      .catch((error) => {
        if (!cancelado) {
          setSlots([]);
          setErrorSlots(error.message || "No se han podido cargar los huecos.");
        }
      })
      .finally(() => {
        if (!cancelado) setCargandoSlots(false);
      });

    return () => {
      cancelado = true;
    };
  }, [fecha, servicio?.id, recarga]);

  // ── Al cambiar de paso, el foco va al título (accesibilidad).
  const montado = useRef(false);
  useEffect(() => {
    if (!montado.current) {
      montado.current = true;
      return;
    }
    tituloPasoRef.current?.focus?.({ preventScroll: true });
  }, [paso]);

  const manana = slots.filter((h) => h < "14:00");
  const tarde = slots.filter((h) => h >= "14:00");

  const irAPaso = (destino) => {
    setAviso("");
    setPaso(destino);
    if (tarjetaRef.current) {
      const reducido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      tarjetaRef.current.scrollIntoView({
        behavior: reducido ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const actualizar = (campo) => (evento) => {
    const valor = evento.target.value;
    setDatos((previos) => ({ ...previos, [campo]: valor }));
    setErrores((previos) => {
      if (!previos[campo]) return previos;
      const { [campo]: _descartado, ...resto } = previos;
      return resto;
    });
  };

  const validarDatos = () => {
    const nuevos = {};
    if (datos.nombre.trim().length < 2) nuevos.nombre = "Escribe tu nombre.";
    if (datos.nombre.trim().length > 80) nuevos.nombre = "El nombre es demasiado largo.";

    const email = datos.email.trim().toLowerCase();
    if (!email) nuevos.email = "Necesitamos tu email para confirmar la cita.";
    else if (!EMAIL_RE.test(email)) nuevos.email = "Ese email no parece válido.";

    const telefono = datos.telefono.replace(/[\s.\-()]/g, "");
    if (telefono && !TEL_RE.test(telefono)) {
      nuevos.telefono = "Teléfono no válido. Ej: 612345678";
    }

    if (!consent) nuevos.consent = "Acepta la política de privacidad para continuar.";

    setErrores(nuevos);
    return nuevos;
  };

  const confirmar = async (evento) => {
    evento.preventDefault();
    if (!servicio || !fecha || !hora) return;

    const nuevos = validarDatos();
    if (Object.keys(nuevos).length) {
      const primero = Object.keys(nuevos)[0];
      document.getElementById(`campo-${primero}`)?.focus?.();
      return;
    }

    setEnviando(true);
    setAviso("");

    try {
      const respuesta = await crearReserva({
        nombre: datos.nombre.trim(),
        email: datos.email.trim().toLowerCase(),
        telefono: datos.telefono.replace(/[\s.\-()]/g, ""),
        servicio: servicio.id,
        fecha_hora: `${fecha}T${hora}`,
        website: datos.website,
      });

      setReserva(respuesta?.reserva ?? { servicio: servicio.title, duracion: servicio.duracion, fecha_hora: `${fecha}T${hora}` });
      setPaso(4);
    } catch (error) {
      const delServidor = error?.payload?.errores;
      if (delServidor) {
        setErrores(delServidor);
        if (delServidor.fecha_hora) {
          setAviso(delServidor.fecha_hora);
          setPaso(2);
          setRecarga((n) => n + 1);
        }
      } else {
        setAviso(error.message || "No se ha podido crear la reserva. Inténtalo de nuevo.");
      }
    } finally {
      setEnviando(false);
    }
  };

  const reiniciar = () => {
    setReserva(null);
    setPaso(1);
    setFecha("");
    setHora("");
    setSlots([]);
    setDatos(DATOS_VACIOS);
    setConsent(false);
    setErrores({});
    setAviso("");
    setServicioId(null);
  };

  return (
    <section id="reserva" className={s.section} aria-labelledby="reserva-titulo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Reserva online</p>
          <h2 id="reserva-titulo" className="title" tabIndex={-1}>
            Tu cita, en <em>un minuto</em>
          </h2>
          <p className="lead">
            Elige servicio, día y hora. Recibirás la confirmación por email.
          </p>
        </div>

        <div className={s.layout} ref={tarjetaRef}>
          <div className={s.card}>
            {paso < 4 && (
              <ol className={s.progreso} aria-label="Pasos de la reserva">
                {PASOS.map((nombre, indice) => {
                  const numero = indice + 1;
                  const estado =
                    numero === paso ? s.pasoActivo : numero < paso ? s.pasoHecho : "";
                  return (
                    <li key={nombre} className={estado} aria-current={numero === paso ? "step" : undefined}>
                      <span className={s.pasoNum}>{numero < paso ? <Icon name="check" size={13} /> : numero}</span>
                      <span className={s.pasoNombre}>{nombre}</span>
                    </li>
                  );
                })}
              </ol>
            )}

            <div aria-live="polite" className={s.avisoZona}>
              {aviso && (
                <p className={s.aviso} role="alert">
                  {aviso}
                </p>
              )}
            </div>

            {paso === 1 && (
              <div className={s.pasoPanel}>
                <h3 ref={tituloPasoRef} tabIndex={-1} className={s.pasoTitle}>
                  ¿Qué te vas a hacer?
                </h3>

                <div className={s.opciones} role="radiogroup" aria-label="Servicio">
                  {SERVICIOS.map((item) => {
                    const activo = servicio?.id === item.id;
                    return (
                      <label key={item.id} className={`${s.opcion} ${activo ? s.opcionActiva : ""}`}>
                        <input
                          type="radio"
                          name="servicio"
                          value={item.id}
                          checked={activo}
                          onChange={() => setServicio(item)}
                          className="sr-only"
                        />
                        <span className={s.opcionInfo}>
                          <strong>{item.title}</strong>
                          <em>
                            {item.categoria} · {duracionLegible(item.duracion)}
                          </em>
                        </span>
                        <span className={s.opcionPrecio}>{item.precio}</span>
                        <span className={s.radio} aria-hidden="true" />
                      </label>
                    );
                  })}
                </div>

                <div className={s.acciones}>
                  <button
                    type="button"
                    className="btn btn--gold"
                    disabled={!servicio}
                    onClick={() => irAPaso(2)}
                  >
                    Continuar
                    <Icon name="arrow" size={17} />
                  </button>
                </div>
              </div>
            )}

            {paso === 2 && (
              <div className={s.pasoPanel}>
                <h3 ref={tituloPasoRef} tabIndex={-1} className={s.pasoTitle}>
                  ¿Cuándo te viene bien?
                </h3>

                <div className={s.fechas}>
                  <label className={s.campo} htmlFor="campo-fecha">
                    <span>Fecha</span>
                    <input
                      id="campo-fecha"
                      type="date"
                      value={fecha}
                      min={hoy || undefined}
                      max={maxFecha}
                      onChange={(evento) => setFecha(evento.target.value)}
                    />
                  </label>

                  <div className={s.atajos} aria-label="Próximos días">
                    {atajos.map((dia) => (
                      <button
                        key={dia}
                        type="button"
                        className={`${s.atajo} ${fecha === dia ? s.atajoActivo : ""}`}
                        onClick={() => setFecha(dia)}
                      >
                        {diaCorto(dia)}
                      </button>
                    ))}
                  </div>
                </div>

                {fecha && (
                  <div className={s.slotsZona}>
                    <p className={s.slotsTitulo}>
                      Horas libres para <strong>{diaLargo(fecha)}</strong>
                    </p>

                    {cargandoSlots && (
                      <div className={s.slotsCargando} role="status">
                        <span className={s.spinner} aria-hidden="true" />
                        Buscando huecos…
                      </div>
                    )}

                    {!cargandoSlots && errorSlots && (
                      <div className={s.slotsError}>
                        <p>{errorSlots}</p>
                        <button type="button" className="btn btn--outline btn--sm" onClick={() => setRecarga((n) => n + 1)}>
                          Reintentar
                        </button>
                      </div>
                    )}

                    {!cargandoSlots && !errorSlots && slots.length === 0 && (
                      <p className={s.slotsVacio}>
                        No quedan huecos ese día. Prueba otro o{" "}
                        <a href={TEL_URL}>llámanos</a>.
                      </p>
                    )}

                    {!cargandoSlots && slots.length > 0 && (
                      <div className={s.slots}>
                        {manana.length > 0 && (
                          <div className={s.grupo}>
                            <p className={s.grupoTitulo}>Mañana</p>
                            <div className={s.grupoSlots}>
                              {manana.map((h) => (
                                <button
                                  key={h}
                                  type="button"
                                  className={`${s.slot} ${hora === h ? s.slotActivo : ""}`}
                                  aria-pressed={hora === h}
                                  onClick={() => setHora(h)}
                                >
                                  {h}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {tarde.length > 0 && (
                          <div className={s.grupo}>
                            <p className={s.grupoTitulo}>Tarde</p>
                            <div className={s.grupoSlots}>
                              {tarde.map((h) => (
                                <button
                                  key={h}
                                  type="button"
                                  className={`${s.slot} ${hora === h ? s.slotActivo : ""}`}
                                  aria-pressed={hora === h}
                                  onClick={() => setHora(h)}
                                >
                                  {h}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className={s.acciones}>
                  <button type="button" className="btn btn--outline" onClick={() => irAPaso(1)}>
                    <Icon name="chevronLeft" size={16} />
                    Atrás
                  </button>
                  <button
                    type="button"
                    className="btn btn--gold"
                    disabled={!fecha || !hora || cargandoSlots}
                    onClick={() => irAPaso(3)}
                  >
                    Continuar
                    <Icon name="arrow" size={17} />
                  </button>
                </div>
              </div>
            )}

            {paso === 3 && (
              <form className={s.pasoPanel} onSubmit={confirmar} noValidate>
                <h3 ref={tituloPasoRef} tabIndex={-1} className={s.pasoTitle}>
                  ¿A nombre de quién?
                </h3>

                <p className={s.resumenCita}>
                  <Icon name="calendar" size={16} />
                  {servicio?.title} · {fechaHoraLarga(`${fecha}T${hora}`)}
                </p>

                <div className={s.campos}>
                  <label className={s.campo} htmlFor="campo-nombre">
                    <span>Nombre *</span>
                    <input
                      id="campo-nombre"
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      value={datos.nombre}
                      onChange={actualizar("nombre")}
                      aria-invalid={Boolean(errores.nombre)}
                      aria-describedby={errores.nombre ? "err-nombre" : undefined}
                      required
                    />
                    {errores.nombre && (
                      <em id="err-nombre" className={s.error}>
                        {errores.nombre}
                      </em>
                    )}
                  </label>

                  <label className={`${s.campo} ${s.campoAncho}`} htmlFor="campo-email">
                    <span>Email *</span>
                    <input
                      id="campo-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="tucorreo@ejemplo.com"
                      value={datos.email}
                      onChange={actualizar("email")}
                      aria-invalid={Boolean(errores.email)}
                      aria-describedby={errores.email ? "err-email" : undefined}
                      required
                    />
                    {errores.email && (
                      <em id="err-email" className={s.error}>
                        {errores.email}
                      </em>
                    )}
                  </label>

                  <label className={s.campo} htmlFor="campo-telefono">
                    <span>Teléfono (opcional)</span>
                    <input
                      id="campo-telefono"
                      name="telefono"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="612 345 678"
                      value={datos.telefono}
                      onChange={actualizar("telefono")}
                      aria-invalid={Boolean(errores.telefono)}
                      aria-describedby={errores.telefono ? "err-telefono" : undefined}
                    />
                    {errores.telefono && (
                      <em id="err-telefono" className={s.error}>
                        {errores.telefono}
                      </em>
                    )}
                  </label>

                  {/* Honeypot: invisible para personas, rellenado por bots. */}
                  <label className={s.trampa} aria-hidden="true" tabIndex={-1}>
                    <span>No rellenar</span>
                    <input
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={datos.website}
                      onChange={actualizar("website")}
                    />
                  </label>
                </div>

                <label className={s.consentimiento}>
                  <input
                    id="campo-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(evento) => {
                      setConsent(evento.target.checked);
                      if (evento.target.checked) {
                        setErrores(({ consent: _descartado, ...resto }) => resto);
                      }
                    }}
                    aria-invalid={Boolean(errores.consent)}
                    aria-describedby={errores.consent ? "err-consent" : undefined}
                  />
                  <span>
                    He leído y acepto la{" "}
                    <a
                      href="#privacidad"
                      onClick={() =>
                        document.getElementById("privacidad")?.setAttribute("open", "")
                      }
                    >
                      política de privacidad
                    </a>
                    . Usaremos tus datos solo para gestionar la cita.
                  </span>
                </label>
                {errores.consent && (
                  <em id="err-consent" className={s.error}>
                    {errores.consent}
                  </em>
                )}

                <div className={s.acciones}>
                  <button
                    type="button"
                    className="btn btn--outline"
                    onClick={() => irAPaso(2)}
                    disabled={enviando}
                  >
                    <Icon name="chevronLeft" size={16} />
                    Atrás
                  </button>
                  <button type="submit" className="btn btn--gold" disabled={enviando}>
                    {enviando ? (
                      <>
                        <span className={s.spinner} aria-hidden="true" />
                        Reservando…
                      </>
                    ) : (
                      <>
                        <Icon name="calendar" size={17} />
                        Confirmar reserva
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {paso === 4 && reserva && (
              <div className={s.exito}>
                <span className={s.exitoIcono}>
                  <Icon name="check" size={30} />
                </span>
                <h3 ref={tituloPasoRef} tabIndex={-1} className={s.exitoTitulo}>
                  ¡Reserva recibida!
                </h3>
                <p className={s.exitoTexto}>
                  {datos.nombre.split(" ")[0] || "Gracias"}, te esperamos el{" "}
                  <strong>{fechaHoraLarga(reserva.fecha_hora)}</strong>.
                  {datos.email && (
                    <>
                      {" "}Te hemos enviado los detalles a <strong>{datos.email}</strong>.
                    </>
                  )}
                </p>

                <dl className={s.exitoDatos}>
                  <div>
                    <dt>Servicio</dt>
                    <dd>{reserva.servicio || servicio?.title}</dd>
                  </div>
                  <div>
                    <dt>Fecha</dt>
                    <dd>{fechaHoraLarga(reserva.fecha_hora)}</dd>
                  </div>
                  <div>
                    <dt>Duración</dt>
                    <dd>{duracionLegible(reserva.duracion || servicio?.duracion)}</dd>
                  </div>
                </dl>

                <div className={s.exitoAcciones}>
                  <button
                    type="button"
                    className="btn btn--gold"
                    onClick={() =>
                      descargarICS(
                        reserva,
                        reserva.duracion || servicio?.duracion || 30,
                      )
                    }
                  >
                    <Icon name="download" size={17} />
                    Añadir al calendario
                  </button>
                  <button type="button" className="btn btn--outline" onClick={reiniciar}>
                    Hacer otra reserva
                  </button>
                </div>

                <p className={s.exitoNota}>
                  ¿Necesitas cambiarla? Llámanos al{" "}
                  <a href={TEL_URL}>{SITE.telefonoVisible}</a>.
                </p>
              </div>
            )}
          </div>

          <aside className={s.aside}>
            <div className={s.resumen}>
              <p className={s.asideTitulo}>Tu cita</p>
              <dl>
                <div>
                  <dt>Servicio</dt>
                  <dd>{servicio?.title || "Por elegir"}</dd>
                </div>
                <div>
                  <dt>Duración</dt>
                  <dd>{servicio ? duracionLegible(servicio.duracion) : "—"}</dd>
                </div>
                <div>
                  <dt>Día</dt>
                  <dd>{fecha ? diaLargo(fecha) : "Por elegir"}</dd>
                </div>
                <div>
                  <dt>Hora</dt>
                  <dd>{hora || "—"}</dd>
                </div>
              </dl>
              {servicio && (
                <p className={s.total}>
                  <span>{servicio.desde ? "Desde" : "Precio"}</span>
                  <strong>{servicio.precio}</strong>
                </p>
              )}
              <p className={s.notaPago}>El pago se realiza en la barbería.</p>
            </div>

            <div className={s.ayuda}>
              <Icon name="phone" size={20} />
              <p>¿Prefieres hablar con nosotros?</p>
              <a href={TEL_URL}>{SITE.telefonoVisible}</a>
              <span>{SITE.horario}</span>
              <span>{SITE.direccion}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
