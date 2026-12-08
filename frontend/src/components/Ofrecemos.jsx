const beneficios = [
  {
    numero: "01",
    titulo: "Lencería exclusiva",
    descripcion:
      "Diseños de encaje y satín que combinan sensualidad, delicadeza y sofisticación."
  },
  {
    numero: "02",
    titulo: "Confort diario",
    descripcion:
      "Prendas de algodón premium pensadas para ofrecer frescura y suavidad."
  },
  {
    numero: "03",
    titulo: "Ajuste perfecto",
    descripcion:
      "Variedad de siluetas para brindar comodidad y libertad de movimiento."
  }
];

function Ofrecemos() {
  return (
    <section id="ofrecemos" className="seccion beneficios">
      <div className="section-title">
        <span className="subtitulo">NUESTRA ESENCIA</span>
        <h2>Lo que ofrecemos</h2>
        <div className="title-line"></div>
      </div>

      <div className="contenedor-ofrecemos">
        {beneficios.map((item) => (
          <article className="beneficio-card" key={item.numero}>
            <span className="beneficio-numero">{item.numero}</span>
            <h3>{item.titulo}</h3>
            <p>{item.descripcion}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Ofrecemos;