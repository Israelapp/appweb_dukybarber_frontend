// Servicios de la barbería. Los precios están en euros (IVA incluido).
// Para añadir uno nuevo, copia un objeto y cambia los datos.
export const SERVICIOS = [
  {
    id: "fade",
    title: "Fade & Style",
    description:
      "Degradados limpios y cortes de precisión adaptados a tu cara y a tu estilo, del clásico al taper más actual.",
    image: "servicio-fade",
    precio: "15 €",
    desde: true,
    tag: "Más pedido",
    categoria: "Corte",
    duracion: 30,
  },
  {
    id: "clasico",
    title: "Corte a tijera",
    description:
      "Técnica de tijera para acabados texturizados y naturales. Un corte que crece bien y aguanta más semanas.",
    image: "servicio-clasico",
    precio: "20 €",
    desde: true,
    tag: "Premium",
    categoria: "Corte",
    duracion: 45,
  },
  {
    id: "barba",
    title: "Barba & perfilado",
    description:
      "Perfilado, arreglo y acabado con navaja y productos específicos para dejar la barba definida.",
    image: "servicio-barba",
    precio: "15 €",
    desde: true,
    categoria: "Barba",
    duracion: 30,
  },
  {
    id: "completo",
    title: "Servicio completo",
    description:
      "Corte personalizado, perfilado de barba, cejas y secado profesional. Sales de la silla listo para lo que venga.",
    image: "servicio-completo",
    precio: "25 €",
    desde: true,
    tag: "Todo incluido",
    categoria: "Pack",
    duracion: 60,
  },
];

export const CATEGORIAS = ["Todos", ...new Set(SERVICIOS.map((s) => s.categoria))];
