import BookingProvider from "./components/BookingProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Servicios from "./components/Servicios";
import Galeria from "./components/Galeria";
import Proceso from "./components/Proceso";
import Reserva from "./components/Reserva";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import StickyCta from "./components/StickyCta";

export default function App() {
  return (
    <BookingProvider>
      <Navbar />
      <main id="contenido">
        <Hero />
        <TrustBar />
        <Servicios />
        <Galeria />
        <Proceso />
        <Reserva />
        <Contacto />
      </main>
      <Footer />
      <StickyCta />
    </BookingProvider>
  );
}
