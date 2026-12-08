function Footer() {
  return (
    <footer className="main-footer">
      <a href="#inicio" className="logo footer-logo">
        Salgado <span>Lingerie</span>
      </a>

      <p>Elegancia y comodidad en tu piel.</p>

      <p className="copyright">
        © {new Date().getFullYear()} Salgado Lingerie. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;