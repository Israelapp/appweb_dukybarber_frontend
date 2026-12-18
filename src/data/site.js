// Datos del negocio en un único sitio: si cambia la dirección o el horario,
// se cambia aquí y se actualiza en toda la web.
export const SITE = {
  nombre: "Duky Barber",
  claim: "Barbería profesional desde 2018",
  descripcion:
    "Barbería en Peñafiel especializada en cortes fade, barba y estilo clásico. Reserva tu cita online en menos de un minuto.",

  direccion: "15 VA-220, Peñafiel, Castilla y León",

  coords: { lat: 41.6002764, lng: -4.1180893 },

  horario: "Lunes a sábado · 9:00 – 20:00",
  horarioCorto: "L–S · 9:00–20:00",

  socials: {
    instagram: "https://www.instagram.com/danis_barberia/",
    facebook: "https://www.facebook.com/danis_barberia/",
    tiktok: "https://www.tiktok.com/danis_barberia/",
  },

  url: "https://www.dukybarber.es/",
};

export const MAPS_URL = `https://www.google.com/maps?q=${SITE.coords.lat},${SITE.coords.lng}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${SITE.coords.lat},${SITE.coords.lng}&z=16&output=embed`;

// Si algún día tienes la ficha de Google con reseñas, pon aquí la nota real
// (por ejemplo 4.9) y el número de reseñas: se mostrará en la portada.
export const GOOGLE_REVIEWS = null;

export const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#reserva", label: "Reservar" },
  { href: "#contacto", label: "Contacto" },
];
