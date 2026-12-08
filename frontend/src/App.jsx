import "./App.css";
import Cabecera from "./components/Cabecera";
import Navbar from "./components/Navbar";
import Inicio from "./components/Inicio";
import Coleccion from "./components/Coleccion";
import Ofrecemos from "./components/Ofrecemos";
import Catalogo from "./components/Catalogo";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Cabecera />
      <Navbar />

      <main>
        <Inicio />
        <Coleccion />
        <Ofrecemos />
        <Catalogo />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}

export default App;