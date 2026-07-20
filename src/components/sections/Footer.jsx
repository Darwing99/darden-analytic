export function Footer() {
  return (
    <footer className="da-footer">
      <div className="da-wrap">
        <div className="da-footer-row">
          <div className="da-footer-section">
            <span style={{ color: "var(--text)", fontWeight: "600" }}>
              Darden Analitycs
            </span>
            <span>Machine Learning · Deep Learning · KNIME</span>
          </div>
          <div className="da-footer-section">
            <span className="da-footer-title">Empresa</span>
            <div className="da-footer-links">
              <a href="#nosotros">Quiénes somos</a>
              <a href="#portafolio">Portafolio</a>
              <a href="#blog">Blog</a>
            </div>
          </div>
          <div className="da-footer-section">
            <span className="da-footer-title">Servicios</span>
            <div className="da-footer-links">
              <a href="#servicios">Data Engineering</a>
              <a href="#servicios">Machine Learning</a>
              <a href="#servicios">Deep Learning</a>
            </div>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid var(--line)",
            paddingTop: "20px",
            textAlign: "center",
            color: "var(--muted)",
            fontSize: "0.8rem",
          }}
        >
          © 2026 Darden Analitycs. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
