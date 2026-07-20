export function Services() {
  const services = [
    {
      tag: "Data Engineering",
      title: "Integración y limpieza de datos",
      desc: "Diseño de flujos ETL en KNIME para consolidar fuentes dispersas en un único repositorio confiable y listo para modelar.",
      color: "da-c-blue",
    },
    {
      tag: "Machine Learning",
      title: "Modelos predictivos y de clasificación",
      desc: "Construcción de árboles de decisión, random forest, regresión y clustering para anticipar demanda, riesgo o comportamiento de clientes.",
      color: "da-c-teal",
    },
    {
      tag: "Deep Learning",
      title: "Redes neuronales aplicadas",
      desc: "Implementación de modelos de deep learning para visión, series de tiempo y procesamiento de texto usando las extensiones de KNIME.",
      color: "da-c-amber",
    },
    {
      tag: "Automatización",
      title: "Flujos automatizados y despliegue",
      desc: "Programación de workflows recurrentes y publicación de resultados en dashboards o APIs conectadas a tus sistemas actuales.",
      color: "da-c-violet",
    },
  ];

  const techs = [
    "KNIME Analytics",
    "Python",
    "TensorFlow",
    "scikit-learn",
    "Pandas",
    "SQL",
    "Power BI",
    "Tableau",
  ];

  return (
    <section className="da-section" id="servicios">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// servicios</span>
          <h2>Cada servicio, un nodo de valor</h2>
          <p>
            Trabajamos con la misma lógica visual de KNIME: bloques especializados que se conectan para resolver el problema completo de tu negocio.
          </p>
        </div>
        <div className="da-services-grid">
          {services.map((svc, i) => (
            <div key={i} className="da-svc-card">
              <div className={`da-svc-top ${svc.color}`}></div>
              <div className="da-svc-body">
                <span className="da-svc-tag">{svc.tag}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "52px" }}>
          <h3 style={{ marginBottom: "20px" }}>Stack tecnológico</h3>
          <div className="da-tech-stack">
            {techs.map((tech, i) => (
              <div key={i} className="da-tech-item">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
