const productos = [
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38.jpeg",
    categoria: "MICROFIBRA PREMIUM",
    nombre: "Tanga Clásica - Nude",
    precio: "$180.00",
    etiqueta: "Más vendido"
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (1).jpeg",
    categoria: "MICROFIBRA PREMIUM",
    nombre: "Tanga Clásica - Rosa",
    precio: "$180.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (2).jpeg",
    categoria: "ENCAJE / MICROFIBRA",
    nombre: "Tanga Sedosa - Azul",
    precio: "$210.00",
    etiqueta: "Edición especial"
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (3).jpeg",
    categoria: "ENCAJE / MICROFIBRA",
    nombre: "Tanga Sedosa - Roja",
    precio: "$210.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (4).jpeg",
    categoria: "ENCAJE / MICROFIBRA",
    nombre: "Tanga Sedosa - Vino",
    precio: "$210.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (5).jpeg",
    categoria: "ENCAJE / MICROFIBRA",
    nombre: "Tanga Sedosa - Índigo",
    precio: "$210.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (6).jpeg",
    categoria: "MICROFIBRA PREMIUM",
    nombre: "Tanga Básica - Blanca",
    precio: "$180.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (7).jpeg",
    categoria: "MICROFIBRA PREMIUM",
    nombre: "Tanga Básica - Gris",
    precio: "$180.00",
    etiqueta: ""
  },
  {
    imagen: "/assets/fotos.jsx/WhatsApp Image 2026-12-08 at 15.04.38 (8).jpeg",
    categoria: "MICROFIBRA PREMIUM",
    nombre: "Tanga Básica - Negro",
    precio: "$180.00",
    etiqueta: "Nueva"
  }
];

function Catalogo() {
  return (
    <section id="catalogo" className="seccion catalogo">
      <div className="section-title">
        <span className="subtitulo">ELIGE TU FAVORITO</span>
        <h2>Nuestro catálogo</h2>
        <div className="title-line"></div>
        <p>Conoce nuestras prendas y encuentra la ideal para ti.</p>
      </div>

      <div className="contenedor-ofrecemos">
        {productos.map((producto, index) => (
          <article className="producto-card" key={index}>
            <div className="producto-imagen">
              <img src={producto.imagen} alt={producto.nombre} />

              {producto.etiqueta && (
                <span className="producto-etiqueta">
                  {producto.etiqueta}
                </span>
              )}
            </div>

            <div className="producto-info">
              <span className="producto-categoria">
                {producto.categoria}
              </span>

              <h3>{producto.nombre}</h3>

              <p className="producto-precio">{producto.precio}</p>

              <a
                className="btn-comprar"
                href={`https://wa.me/525643982238?text=${encodeURIComponent(
                  `Hola, me interesa el producto ${producto.nombre} con precio de ${producto.precio}. ¿Está disponible?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Catalogo;