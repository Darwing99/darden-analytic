export function About() {
  const team = [
    {
      initials: "MD",
      name: "María Duarte",
      role: "Data Science Lead",
      color: "rgba(91,157,249,0.15)",
      textColor: "var(--blue)",
    },
    {
      initials: "JR",
      name: "Javier Rovira",
      role: "ML Engineer",
      color: "rgba(79,209,197,0.15)",
      textColor: "var(--teal)",
    },
    {
      initials: "CL",
      name: "Carla López",
      role: "Consultora de Negocio",
      color: "rgba(245,166,35,0.15)",
      textColor: "var(--amber)",
    },
  ];

  return (
    <section className="da-section da-alt" id="nosotros">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// quiénes somos</span>
          <h2>Un equipo que piensa en flujos, no en tareas sueltas</h2>
        </div>
        <div className="da-about-grid">
          <div className="da-about-col">
            <h3>Misión</h3>
            <p>
              Ayudar a empresas de cualquier tamaño a tomar decisiones basadas
              en datos, diseñando soluciones de analítica avanzada accesibles,
              explicables y sostenibles en el tiempo.
            </p>
            <h3>Visión</h3>
            <p>
              Ser la consultora de referencia en Latinoamérica para la adopción
              de Machine Learning y Deep Learning sobre plataformas low-code
              como KNIME.
            </p>
          </div>
          <div className="da-about-col">
            <h3>Nuestro equipo</h3>
            <p>
              Un grupo multidisciplinario de científicos de datos, ingenieros y
              consultores de negocio con más de 8 años de experiencia.
            </p>
            <div className="da-team-row">
              {team.map((member, i) => (
                <div key={i} className="da-team-card">
                  <div
                    className="da-avatar"
                    style={{ background: member.color, color: member.textColor }}
                  >
                    {member.initials}
                  </div>
                  <h4>{member.name}</h4>
                  <span>{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
