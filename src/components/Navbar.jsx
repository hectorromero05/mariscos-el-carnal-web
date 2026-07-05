import { WHATSAPP_URL } from "../data";

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <a className="brand" href="#inicio" aria-label="Mariscos El Carnal inicio">
        <img src="/logo.png" alt="Logo Mariscos El Carnal" />
        <span>Mariscos El Carnal</span>
      </a>
      <div className="nav-links">
        <a href="#menu">Menú</a>
        <a href="#especialidades">Especialidades</a>
        <a href="#ninos">Niños</a>
        <a href="#postres">Postres</a>
        <a href="#ubicacion">Ubicación</a>
        <a className="nav-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </nav>
  );
}
