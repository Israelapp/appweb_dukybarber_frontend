import Icon from "./Icon";
import s from "./TrustBar.module.css";

const ITEMS = [
  { icon: "calendar", titulo: "Reserva online", texto: "Confirmación al instante" },
  { icon: "clock", titulo: "Sin esperas", texto: "Llega a tu hora" },
  { icon: "scissors", titulo: "Productos premium", texto: "Cuidado real del pelo" },
  { icon: "card", titulo: "Pago con tarjeta", texto: "Efectivo o contacto" },
];

export default function TrustBar() {
  return (
    <section className={s.bar} aria-label="Ventajas de reservar en Duky Barber">
      <ul className={`container ${s.list}`}>
        {ITEMS.map((item) => (
          <li key={item.titulo}>
            <Icon name={item.icon} size={22} />
            <span>
              <strong>{item.titulo}</strong>
              {item.texto}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
