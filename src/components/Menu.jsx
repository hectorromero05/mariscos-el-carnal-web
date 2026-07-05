const groups = [
  ["Menú para niños", ["Burger kid filete de pescado", "Camarón", "Res", "Nuggets de filete de pescado"]],
  ["Postres", ["Helado", "Chongos", "Plátanos El Carnal", "Peach Melba", "Crepas"]],
  ["Para acompañar", ["Arroz", "Papas a la francesa", "Guacamole", "Ensalada verde", "Quesadillas", "Puré de papa"]],
  ["Mariscos", ["Mariscos de la casa", "Platillos para compartir", "Camarones", "Filete de pescado"]],
  ["Bebidas / café", ["Capuchino", "Café americano"]],
  ["Especialidades del mar", ["Antojos con camarón", "Platillos familiares", "Acompañamientos playeros"]],
];
export default function Menu() { return <section className="section menu-board" id="menu"><p className="eyebrow">Menú familiar</p><h2>Carta playera para comer sin complicaciones</h2><div className="menu-shell">{groups.map(([title, items])=><article className="menu-panel" key={title}><h3>{title}</h3><ul>{items.map(i=><li key={i}><span>{i}</span></li>)}</ul></article>)}</div></section>; }
