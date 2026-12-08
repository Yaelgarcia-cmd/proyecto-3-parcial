const colecciones = [
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (3).jpeg",
    nombre: "Tonos Intensos",
    descripcion: "Color, delicadeza y presencia."
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (5).jpeg",
    nombre: "Azules Exclusivos",
    descripcion: "Diseños suaves y modernos."
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (7).jpeg",
    nombre: "Básicos Elegantes",
    descripcion: "Comodidad para cada día."
  }
];

function Coleccion() {
  return (
    <section id="coleccion" className="seccion">
      <div className="section-title">
        <span className="subtitulo">DESCUBRE LO NUEVO</span>
        <h2>Nueva colección</h2>
        <div className="title-line"></div>
        <p>Encuentra tu estilo en cada detalle.</p>
      </div>

      <div className="contenedor-ofrecemos">
        {colecciones.map((item, index) => (
          <article className="offer-card" key={index}>
            <div className="imagen-contenedor">
              <img src={item.imagen} alt={item.nombre} />
            </div>
            <div className="card-content">
              <h3>{item.nombre}</h3>
              <p>{item.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Coleccion;