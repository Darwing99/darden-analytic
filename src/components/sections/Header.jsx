import { Button } from "../../shared/Button";

export function Header() {
  return (
    <header className="da-header">
      <nav className="da-nav">
        <div className="da-logo">
          <div className="da-logo-mark">
            <span className="da-n1"></span>
            <span className="da-n2"></span>
            <span className="da-n3"></span>
          </div>
          Darden<span style={{ color: "var(--teal)" }}>·</span>Analitycs
        </div>
        <div className="da-navlinks">
          <a href="#servicios">Servicios</a>
          <a href="#portafolio">Portafolio</a>
          <a href="#nosotros">Quiénes somos</a>
          <a href="#blog">Blog</a>
          <a href="#contacto">Contáctanos</a>
        </div>
        <Button href="#contacto">Agenda una llamada</Button>
      </nav>
    </header>
  );
}
