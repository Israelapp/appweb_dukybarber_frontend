import { SITE } from "../data/site";

const pad = (n) => String(n).padStart(2, "0");

/** Escapa texto para el formato iCalendar (RFC 5545). */
function esc(texto = "") {
  return String(texto)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Genera un .ics y lo descarga. `reserva` es la respuesta del backend:
 * { nombre, servicio, fecha_hora: "YYYY-MM-DDTHH:MM" }.
 */
export function descargarICS(reserva, duracionMinutos = 30) {
  const [fecha, hora] = reserva.fecha_hora.split("T");
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const [hh, mm] = hora.split(":").map(Number);

  const inicio = new Date(anio, mes - 1, dia, hh, mm);
  const fin = new Date(inicio.getTime() + duracionMinutos * 60000);

  const stamp = (d) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(
      d.getHours(),
    )}${pad(d.getMinutes())}00`;

  const ahora = new Date();
  const dtstamp = `${ahora.getUTCFullYear()}${pad(ahora.getUTCMonth() + 1)}${pad(
    ahora.getUTCDate(),
  )}T${pad(ahora.getUTCHours())}${pad(ahora.getUTCMinutes())}${pad(
    ahora.getUTCSeconds(),
  )}Z`;

  const lineas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Duky Barber//Reservas//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:duky-${reserva.id ?? Date.now()}@dukybarber.es`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${stamp(inicio)}`,
    `DTEND:${stamp(fin)}`,
    `SUMMARY:${esc(`${reserva.servicio} · ${SITE.nombre}`)}`,
    `DESCRIPTION:${esc(
      `Cita en ${SITE.nombre}. Servicio: ${reserva.servicio}. ` +
        `Si necesitas cambiarla, llama al ${SITE.telefonoVisible}.`,
    )}`,
    `LOCATION:${esc(`${SITE.nombre}, ${SITE.direccion}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc("Tu cita en Duky Barber es en 2 horas")}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lineas.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = `cita-duky-barber-${fecha}.ics`;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}
