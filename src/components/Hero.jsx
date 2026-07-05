import { MAPS_URL, WHATSAPP_URL } from "../data";

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="wave wave-one" />
      <div className="hero-copy">
        <p className="eyebrow">Sabor de costa en Zapopan</p>
        <h1>Mariscos para venir con hambre y salir contento.</h1>
        <p className="hero-text">En Mariscos El Carnal encuentras platillos del mar, opciones para niños, postres y acompañamientos para disfrutar en familia.</p>
        <div className="button-row">
          <a className="btn btn-primary" href="#menu">Ver menú</a>
          <a className="btn btn-blue" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Abrir WhatsApp</a>
          <a className="btn btn-light" href={MAPS_URL} target="_blank" rel="noreferrer">Cómo llegar</a>
        </div>
      </div>
      <div className="hero-card" aria-label="Fachada y ambiente de Mariscos El Carnal">
        <img src="/hero.jpg" alt="Fachada de Mariscos El Carnal" />
        <div className="boat-badge">⛵ Marisquería familiar</div>
      </div>
      <div className="floating-icons" aria-hidden="true"><span>🦐</span><span>🐟</span><span>🍋</span><span>🐚</span></div>
    </header>
  );
}
