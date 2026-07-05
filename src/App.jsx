import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import Menu from "./components/Menu";
import KidsMenu from "./components/KidsMenu";
import Desserts from "./components/Desserts";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Specialties />
        <Menu />
        <KidsMenu />
        <Desserts />
        <section className="ambience">
          <p className="eyebrow">Ambiente familiar</p>
          <h2>Un lugar casual para comer mariscos, venir con familia y disfrutar sin complicaciones.</h2>
          <p>Sabor de costa en Zapopan, colores alegres, mesa compartida y antojos para todos.</p>
        </section>
        <Gallery />
        <Reviews />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
