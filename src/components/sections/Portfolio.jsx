export function Portfolio() {
  const projects = [
    {
      type: "Machine Learning",
      title: "Predicción de Demanda",
      desc: "Modelo de pronóstico de ventas para empresa minorista, reduciendo costos de inventario en 22%.",
      tags: ["Python", "Regresión"],
      icon: (
        <svg viewBox="0 0 300 160" style={{ width: "80%", height: "80%" }}>
          <rect x="20" y="40" width="60" height="80" fill="#5B9DF9" opacity="0.3" />
          <rect x="100" y="30" width="60" height="90" fill="#4FD1C5" opacity="0.3" />
          <rect x="180" y="50" width="60" height="70" fill="#F5A623" opacity="0.3" />
        </svg>
      ),
    },
    {
      type: "Deep Learning",
      title: "Clasificación de Imágenes",
      desc: "Red neuronal CNN para detección de anomalías en línea de producción con 96.5% de precisión.",
      tags: ["TensorFlow", "CNN"],
      icon: (
        <svg viewBox="0 0 300 160">
          <circle cx="75" cy="80" r="30" fill="#B18CFF" opacity="0.3" />
          <circle cx="150" cy="70" r="25" fill="#4FD1C5" opacity="0.3" />
          <circle cx="225" cy="85" r="28" fill="#5B9DF9" opacity="0.3" />
        </svg>
      ),
    },
    {
      type: "Data Engineering",
      title: "ETL Automatizado",
      desc: "Pipeline de transformación de datos en tiempo real para análisis de comportamiento de usuarios.",
      tags: ["KNIME", "SQL"],
      icon: (
        <svg viewBox="0 0 300 160">
          <path d="M 20 140 Q 75 40, 130 100 T 240 80" stroke="#4FD1C5" strokeWidth="3" fill="none" opacity="0.3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="da-section da-alt" id="portafolio">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// portafolio</span>
          <h2>Trabajos realizados</h2>
          <p>
            Una selección de proyectos exitosos que demuestran nuestra experiencia y capacidad de entrega.
          </p>
        </div>
        <div className="da-portfolio-grid">
          {projects.map((proj, i) => (
            <div key={i} className="da-project-card">
              <div className="da-project-thumb">{proj.icon}</div>
              <div className="da-project-body">
                <span className="da-project-type">{proj.type}</span>
                <h3 className="da-project-title">{proj.title}</h3>
                <p className="da-project-desc">{proj.desc}</p>
                <div className="da-project-tags">
                  {proj.tags.map((tag, j) => (
                    <span key={j} className="da-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
