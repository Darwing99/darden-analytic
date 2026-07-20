export function Blog() {
  const posts = [
    {
      date: "12 jul. 2026",
      title: "5 nodos de KNIME que todo analista debería dominar",
      desc: "Un recorrido práctico por los bloques más usados para limpiar y transformar datos antes de modelar.",
      icon: (
        <svg viewBox="0 0 300 130">
          <polyline
            points="0,100 40,80 80,90 120,50 160,60 200,30 240,45 300,10"
            fill="none"
            stroke="#4FD1C5"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      date: "03 jul. 2026",
      title: "Machine Learning vs. Deep Learning: cuándo usar cada uno",
      desc: "Criterios prácticos para elegir el enfoque correcto según el volumen y tipo de datos disponibles.",
      icon: (
        <svg viewBox="0 0 300 130">
          <circle cx="60" cy="65" r="18" fill="none" stroke="#5B9DF9" strokeWidth="2" />
          <circle cx="150" cy="40" r="14" fill="none" stroke="#F5A623" strokeWidth="2" />
          <circle cx="230" cy="80" r="20" fill="none" stroke="#B18CFF" strokeWidth="2" />
        </svg>
      ),
    },
    {
      date: "21 jun. 2026",
      title: "Cómo automatizar reportes con workflows de KNIME",
      desc: "Guía paso a paso para programar flujos recurrentes y enviar resultados directamente a tu equipo.",
      icon: (
        <svg viewBox="0 0 300 130">
          <rect x="20" y="70" width="20" height="40" fill="#4FD1C5" />
          <rect x="60" y="50" width="20" height="60" fill="#5B9DF9" />
          <rect x="100" y="30" width="20" height="80" fill="#F5A623" />
          <rect x="140" y="55" width="20" height="55" fill="#B18CFF" />
        </svg>
      ),
    },
  ];

  return (
    <section className="da-section" id="blog">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// blog</span>
          <h2>Ideas sobre analítica y KNIME</h2>
          <p>
            Artículos breves para entender cómo aplicar Machine Learning y Deep
            Learning en problemas reales.
          </p>
        </div>
        <div className="da-blog-grid">
          {posts.map((post, i) => (
            <div key={i} className="da-blog-card">
              <div className="da-blog-thumb">{post.icon}</div>
              <div className="da-blog-body">
                <span className="da-blog-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.desc}</p>
                <a className="da-blog-link" href="#">
                  Leer artículo →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
