function Contacto() {
  return (
    <section id="redes" className="contacto">
      <span className="subtitulo">ESTAMOS PARA TI</span>
      <h2>Únete a nuestra comunidad</h2>

      <p>
        Síguenos en nuestras redes sociales y descubre nuestras
        novedades, colecciones y promociones.
      </p>

      <div className="social-links">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          Facebook
        </a>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
        >
          Instagram
        </a>

        <a
          href="https://wa.me/525643982238"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn whatsapp"
        >
          WhatsApp
        </a>
      </div>
    </section>
  );
}

export default Contacto;