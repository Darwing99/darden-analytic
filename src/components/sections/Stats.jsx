export function Stats() {
  const stats = [
    { num: "45+", label: "Proyectos completados" },
    { num: "38", label: "Clientes satisfechos" },
    { num: "95%", label: "Tasa de retención" },
    { num: "8 años", label: "En la industria" },
  ];

  return (
    <section className="da-section da-alt" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// estadísticas</span>
          <h2>Números que hablan por sí solos</h2>
        </div>
        <div className="da-stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="da-stat-card">
              <div className="da-stat-num">{stat.num}</div>
              <div className="da-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
