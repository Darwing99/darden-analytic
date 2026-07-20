export function Testimonials() {
  const testimonials = [
    {
      text: "Darden Analitycs transformó nuestros procesos de datos. La implementación fue rápida y el equipo siempre estuvo disponible para consultas.",
      name: "Roberto Castro",
      role: "CEO, Tech Solutions SA",
      initials: "RC",
      color: "rgba(91,157,249,0.15)",
      textColor: "var(--blue)",
    },
    {
      text: "Su experiencia en Deep Learning fue clave. El modelo que desarrollaron mejoró nuestra tasa de predicción en un 18%.",
      name: "María López",
      role: "Director Analítica, InnovateCorp",
      initials: "ML",
      color: "rgba(79,209,197,0.15)",
      textColor: "var(--teal)",
    },
    {
      text: "Profesionales, puntuales y con excelente manejo de KNIME. Recomendamos sin dudarlo a Darden Analitycs a cualquier empresa.",
      name: "Andrés Córdoba",
      role: "Manager Tecnología, DataFirst Ltd",
      initials: "AC",
      color: "rgba(245,166,35,0.15)",
      textColor: "var(--amber)",
    },
  ];

  return (
    <section className="da-section">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// testimonios</span>
          <h2>Lo que dicen nuestros clientes</h2>
        </div>
        <div className="da-testimonials-grid">
          {testimonials.map((test, i) => (
            <div key={i} className="da-testimonial-card">
              <p className="da-testimonial-text">"{test.text}"</p>
              <div className="da-testimonial-author">
                <div
                  className="da-testimonial-avatar"
                  style={{ background: test.color, color: test.textColor }}
                >
                  {test.initials}
                </div>
                <div className="da-testimonial-info">
                  <h4>{test.name}</h4>
                  <span>{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
