const specialties = ["Camarón", "Res", "Nuggets de filete de pescado", "Platillos infantiles", "Postres", "Acompañamientos", "Mariscos de la casa", "Platillos para compartir"];

export default function Specialties() {
  return (
    <section className="section specialties" id="especialidades">
      <p className="eyebrow">Especialidades del mar</p>
      <h2>Para chicos, grandes y antojos de costa</h2>
      <div className="specialty-grid">
        {specialties.map((item, index) => <article className="specialty-card" key={item}><span>{["🦐","🥩","🐟","🍔","🍨","🥑","⚓","🍽️"][index]}</span><h3>{item}</h3><p>Porciones sabrosas, estilo casual y sabor para compartir en mesa.</p></article>)}
      </div>
    </section>
  );
}
