import { useState } from "react";

export default function DardenAnalitycs() {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "", empresa: "", presupuesto: "", industria: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setForm({ nombre: "", correo: "", mensaje: "", empresa: "", presupuesto: "", industria: "" }), 3000);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="da-root">
      <style>{`
        .da-root{
          --bg:#0B0F14;
          --surface:#121821;
          --surface-2:#182230;
          --line:#233042;
          --text:#E8ECF1;
          --muted:#8B98A8;
          --teal:#4FD1C5;
          --amber:#F5A623;
          --blue:#5B9DF9;
          --violet:#B18CFF;
          background:var(--bg);
          color:var(--text);
          font-family:'Inter',sans-serif;
          line-height:1.6;
        }
        .da-root h1,.da-root h2,.da-root h3,.da-root h4{
          font-family:'Space Grotesk',sans-serif;font-weight:600;letter-spacing:-0.01em;
        }
        .da-root .mono{font-family:'JetBrains Mono',monospace;}
        .da-root a{color:inherit;text-decoration:none;}
        .da-wrap{max-width:1120px;margin:0 auto;padding:0 28px;}
        .da-root a:focus-visible, .da-root button:focus-visible, .da-root input:focus-visible, .da-root textarea:focus-visible{
          outline:2px solid var(--teal); outline-offset:3px;
        }
        @media (prefers-reduced-motion: reduce){
          .da-root *{animation-duration:0.001ms !important; transition-duration:0.001ms !important;}
        }

        .da-header{position:sticky;top:0;z-index:100;background:rgba(11,15,20,0.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);}
        .da-nav{display:flex;align-items:center;justify-content:space-between;padding:18px 28px;max-width:1120px;margin:0 auto;}
        .da-logo{display:flex;align-items:center;gap:10px;font-family:'Space Grotesk';font-weight:700;font-size:1.05rem;}
        .da-logo-mark{width:26px;height:26px;position:relative;}
        .da-logo-mark span{position:absolute;width:8px;height:8px;border-radius:2px;}
        .da-n1{background:var(--blue);top:2px;left:2px;}
        .da-n2{background:var(--teal);top:2px;right:2px;}
        .da-n3{background:var(--amber);bottom:2px;left:9px;}
        .da-navlinks{display:flex;gap:32px;font-size:0.92rem;color:var(--muted);}
        .da-navlinks a:hover{color:var(--teal);transition:color .2s ease;}
        .da-nav-cta{background:var(--teal);color:#04110F;padding:9px 18px;border-radius:6px;font-weight:600;font-size:0.88rem;transition:transform .15s ease,background .15s ease;}
        .da-nav-cta:hover{background:#6EE0D5;transform:translateY(-2px);}

        .da-hero{padding:96px 0 60px;position:relative;}
        .da-eyebrow{display:inline-flex;align-items:center;gap:8px;color:var(--teal);font-size:0.8rem;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:20px;animation:fadeInDown 0.6s ease;}
        .da-eyebrow::before{content:'';width:6px;height:6px;background:var(--teal);border-radius:50%;display:inline-block;}
        .da-hero h1{font-size:clamp(2.2rem,5vw,3.6rem);line-height:1.08;max-width:820px;margin-bottom:22px;animation:fadeInUp 0.8s ease 0.1s both;}
        .da-hero h1 em{font-style:normal;color:var(--teal);}
        .da-hero p.da-lead{font-size:1.12rem;color:var(--muted);max-width:600px;margin-bottom:34px;animation:fadeInUp 0.8s ease 0.2s both;}
        .da-hero-actions{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:64px;animation:fadeInUp 0.8s ease 0.3s both;}
        .da-btn-primary{background:var(--teal);color:#04110F;padding:13px 26px;border-radius:6px;font-weight:600;font-size:0.95rem;display:inline-block;border:none;cursor:pointer;transition:transform .15s ease,background .15s ease,box-shadow .15s ease;}
        .da-btn-primary:hover{background:#6EE0D5;transform:translateY(-2px);box-shadow:0 8px 16px rgba(79,209,197,0.2);}
        .da-btn-ghost{border:1px solid var(--line);color:var(--text);padding:13px 26px;border-radius:6px;font-weight:500;font-size:0.95rem;display:inline-block;transition:border-color .15s ease,color .15s ease,background .15s ease;}
        .da-btn-ghost:hover{border-color:var(--teal);color:var(--teal);background:rgba(79,209,197,0.05);}

        .da-pipeline{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:32px 24px 26px;overflow-x:auto;animation:fadeInUp 0.8s ease 0.4s both;}
        .da-pipeline-label{font-size:0.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:18px;}
        .da-pipe-row{display:flex;align-items:center;min-width:640px;}
        .da-node{display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0;width:130px;text-align:center;}
        .da-node-box{width:52px;height:52px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-size:0.7rem;font-weight:600;border:1px solid;animation:daPulse 3.2s ease-in-out infinite;}
        .da-n-blue{background:rgba(91,157,249,0.12);border-color:var(--blue);color:var(--blue);}
        .da-n-teal{background:rgba(79,209,197,0.12);border-color:var(--teal);color:var(--teal);}
        .da-n-amber{background:rgba(245,166,35,0.12);border-color:var(--amber);color:var(--amber);}
        .da-n-violet{background:rgba(177,140,255,0.12);border-color:var(--violet);color:var(--violet);}
        .da-node-name{font-size:0.78rem;color:var(--muted);}
        .da-connector{flex:1;height:2px;background:linear-gradient(90deg,var(--line),var(--line) 50%,transparent 50%);background-size:10px 2px;min-width:24px;position:relative;top:-19px;}
        @keyframes daPulse{0%,100%{box-shadow:0 0 0 0 rgba(79,209,197,0);}50%{box-shadow:0 0 0 4px rgba(79,209,197,0.08);}}
        @keyframes fadeInDown{from{opacity:0;transform:translateY(-10px);}to{opacity:1;transform:translateY(0);}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}

        .da-stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:24px;margin-bottom:60px;}
        .da-stat-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;text-align:center;transition:transform .2s ease,border-color .2s ease;}
        .da-stat-card:hover{transform:translateY(-4px);border-color:var(--teal);}
        .da-stat-num{font-size:2.4rem;font-weight:700;color:var(--teal);margin-bottom:8px;}
        .da-stat-label{font-size:0.9rem;color:var(--muted);}

        .da-section{padding:88px 0;}
        .da-section.da-alt{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line);}
        .da-sec-head{max-width:600px;margin-bottom:52px;}
        .da-sec-tag{color:var(--teal);font-family:'JetBrains Mono';font-size:0.8rem;margin-bottom:10px;display:block;}
        .da-sec-head h2{font-size:clamp(1.6rem,3.5vw,2.3rem);}
        .da-sec-head p{color:var(--muted);margin-top:14px;font-size:1.02rem;}

        .da-services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;}
        .da-svc-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:transform .18s ease,border-color .18s ease;}
        .da-svc-card:hover{transform:translateY(-3px);border-color:var(--teal);}
        .da-svc-top{height:5px;}
        .da-c-blue{background:var(--blue);} .da-c-teal{background:var(--teal);} .da-c-amber{background:var(--amber);} .da-c-violet{background:var(--violet);}
        .da-svc-body{padding:26px 24px 28px;}
        .da-svc-tag{font-family:'JetBrains Mono';font-size:0.7rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em;}
        .da-svc-body h3{font-size:1.12rem;margin:10px 0 10px;}
        .da-svc-body p{color:var(--muted);font-size:0.92rem;}

        .da-portfolio-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;}
        .da-project-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:transform .2s ease,border-color .2s ease;}
        .da-project-card:hover{transform:translateY(-4px);border-color:var(--teal);}
        .da-project-thumb{height:160px;background:linear-gradient(135deg,#182230,#0B0F14);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;}
        .da-project-thumb svg{opacity:0.6;}
        .da-project-body{padding:24px;}
        .da-project-type{font-family:'JetBrains Mono';font-size:0.7rem;color:var(--teal);text-transform:uppercase;margin-bottom:8px;}
        .da-project-title{font-size:1.1rem;margin-bottom:10px;color:var(--text);}
        .da-project-desc{font-size:0.9rem;color:var(--muted);margin-bottom:14px;}
        .da-project-tags{display:flex;gap:8px;flex-wrap:wrap;}
        .da-tag{background:rgba(79,209,197,0.1);color:var(--teal);padding:4px 10px;border-radius:4px;font-size:0.75rem;}

        .da-testimonials-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;}
        .da-testimonial-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;transition:transform .2s ease;}
        .da-testimonial-card:hover{transform:translateY(-3px);}
        .da-testimonial-text{font-size:0.95rem;color:var(--muted);margin-bottom:20px;font-style:italic;}
        .da-testimonial-author{display:flex;gap:12px;align-items:center;}
        .da-testimonial-avatar{width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;}
        .da-testimonial-info h4{font-size:0.95rem;margin-bottom:2px;}
        .da-testimonial-info span{font-size:0.8rem;color:var(--muted);}

        .da-tech-stack{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;}
        .da-tech-item{background:rgba(79,209,197,0.1);border:1px solid rgba(79,209,197,0.2);padding:8px 16px;border-radius:6px;font-size:0.85rem;color:var(--teal);transition:all .2s ease;}
        .da-tech-item:hover{background:rgba(79,209,197,0.2);border-color:var(--teal);}

        .da-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;}
        @media(max-width:800px){.da-about-grid{grid-template-columns:1fr;}}
        .da-about-col h3{font-size:1.05rem;color:var(--teal);margin-bottom:10px;}
        .da-about-col p{color:var(--muted);margin-bottom:26px;font-size:0.98rem;}
        .da-team-row{display:flex;gap:16px;margin-top:8px;flex-wrap:wrap;}
        .da-team-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px;width:150px;}
        .da-avatar{width:38px;height:38px;border-radius:8px;margin-bottom:12px;display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk';font-weight:700;font-size:0.85rem;}
        .da-team-card h4{font-size:0.9rem;margin-bottom:3px;}
        .da-team-card span{font-size:0.76rem;color:var(--muted);}

        .da-blog-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px;}
        .da-blog-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;overflow:hidden;transition:border-color .18s ease;}
        .da-blog-card:hover{border-color:var(--teal);}
        .da-blog-thumb{height:130px;position:relative;overflow:hidden;background:linear-gradient(135deg,#182230,#0B0F14);}
        .da-blog-thumb svg{width:100%;height:100%;}
        .da-blog-body{padding:22px 22px 26px;}
        .da-blog-date{font-family:'JetBrains Mono';font-size:0.72rem;color:var(--teal);}
        .da-blog-body h3{font-size:1.05rem;margin:10px 0 10px;}
        .da-blog-body p{color:var(--muted);font-size:0.9rem;margin-bottom:14px;}
        .da-blog-link{font-size:0.85rem;color:var(--teal);font-weight:500;}

        .da-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;}
        @media(max-width:800px){.da-contact-grid{grid-template-columns:1fr;}}
        .da-field{margin-bottom:20px;}
        .da-field label{display:block;font-size:0.82rem;color:var(--muted);margin-bottom:8px;font-family:'JetBrains Mono';}
        .da-field input,.da-field textarea,.da-field select{width:100%;background:var(--surface-2);border:1px solid var(--line);border-radius:6px;padding:12px 14px;color:var(--text);font-family:'Inter';font-size:0.95rem;transition:border-color .2s ease;}
        .da-field input:focus,.da-field textarea:focus,.da-field select:focus{border-color:var(--teal);outline:none;}
        .da-field textarea{resize:vertical;min-height:110px;}
        .da-form-status{margin-top:14px;font-size:0.88rem;color:var(--teal);animation:fadeInUp 0.3s ease;}
        .da-contact-info-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:28px;}
        .da-contact-info-card h3{font-size:1.05rem;margin-bottom:18px;}
        .da-info-row{display:flex;gap:12px;margin-bottom:16px;font-size:0.92rem;color:var(--muted);}
        .da-info-row b{color:var(--text);font-weight:500;display:block;font-size:0.82rem;font-family:'JetBrains Mono';margin-bottom:2px;}

        .da-footer{border-top:1px solid var(--line);padding:48px 0;color:var(--muted);font-size:0.85rem;}
        .da-footer-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-bottom:28px;}
        .da-footer-section{display:flex;flex-direction:column;gap:8px;}
        .da-footer-title{color:var(--text);font-weight:600;margin-bottom:12px;}
        .da-footer-links a{color:var(--muted);transition:color .2s ease;}
        .da-footer-links a:hover{color:var(--teal);}
        .da-social-links{display:flex;gap:12px;}
        .da-social-link{width:36px;height:36px;border:1px solid var(--line);border-radius:6px;display:flex;align-items:center;justify-content:center;transition:all .2s ease;}
        .da-social-link:hover{border-color:var(--teal);color:var(--teal);}

        @media(max-width:720px){
          .da-navlinks{display:none;}
          .da-portfolio-grid{grid-template-columns:1fr;}
          .da-testimonials-grid{grid-template-columns:1fr;}
        }
      `}</style>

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
          <a href="#contacto" className="da-nav-cta">Agenda una llamada</a>
        </nav>
      </header>

      <section className="da-hero">
        <div className="da-wrap">
          <span className="da-eyebrow">Consultoría en analítica avanzada</span>
          <h1>Convertimos tus datos en flujos de <em>decisiones inteligentes</em>, nodo por nodo.</h1>
          <p className="da-lead">Diseñamos e implementamos modelos de Machine Learning y Deep Learning sobre KNIME, desde la ingesta de datos hasta el despliegue en producción.</p>
          <div className="da-hero-actions">
            <a href="#contacto" className="da-btn-primary">Solicitar propuesta</a>
            <a href="#servicios" className="da-btn-ghost">Ver servicios</a>
          </div>

          <div className="da-pipeline">
            <span className="da-pipeline-label">Flujo típico de un proyecto</span>
            <div className="da-pipe-row">
              <div className="da-node">
                <div className="da-node-box da-n-blue">IN</div>
                <span className="da-node-name">Ingesta de datos</span>
              </div>
              <div className="da-connector"></div>
              <div className="da-node">
                <div className="da-node-box da-n-teal">ETL</div>
                <span className="da-node-name">Limpieza y transformación</span>
              </div>
              <div className="da-connector"></div>
              <div className="da-node">
                <div className="da-node-box da-n-amber">ML</div>
                <span className="da-node-name">Modelado predictivo</span>
              </div>
              <div className="da-connector"></div>
              <div className="da-node">
                <div className="da-node-box da-n-violet">DL</div>
                <span className="da-node-name">Redes neuronales</span>
              </div>
              <div className="da-connector"></div>
              <div className="da-node">
                <div className="da-node-box da-n-teal">OUT</div>
                <span className="da-node-name">Dashboard / API</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section da-alt" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// estadísticas</span>
            <h2>Números que hablan por sí solos</h2>
          </div>
          <div className="da-stats-grid">
            <div className="da-stat-card">
              <div className="da-stat-num">45+</div>
              <div className="da-stat-label">Proyectos completados</div>
            </div>
            <div className="da-stat-card">
              <div className="da-stat-num">38</div>
              <div className="da-stat-label">Clientes satisfechos</div>
            </div>
            <div className="da-stat-card">
              <div className="da-stat-num">95%</div>
              <div className="da-stat-label">Tasa de retención</div>
            </div>
            <div className="da-stat-card">
              <div className="da-stat-num">8 años</div>
              <div className="da-stat-label">En la industria</div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section" id="servicios">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// servicios</span>
            <h2>Cada servicio, un nodo de valor</h2>
            <p>Trabajamos con la misma lógica visual de KNIME: bloques especializados que se conectan para resolver el problema completo de tu negocio.</p>
          </div>
          <div className="da-services-grid">
            <div className="da-svc-card">
              <div className="da-svc-top da-c-blue"></div>
              <div className="da-svc-body">
                <span className="da-svc-tag">Data Engineering</span>
                <h3>Integración y limpieza de datos</h3>
                <p>Diseño de flujos ETL en KNIME para consolidar fuentes dispersas en un único repositorio confiable y listo para modelar.</p>
              </div>
            </div>
            <div className="da-svc-card">
              <div className="da-svc-top da-c-teal"></div>
              <div className="da-svc-body">
                <span className="da-svc-tag">Machine Learning</span>
                <h3>Modelos predictivos y de clasificación</h3>
                <p>Construcción de árboles de decisión, random forest, regresión y clustering para anticipar demanda, riesgo o comportamiento de clientes.</p>
              </div>
            </div>
            <div className="da-svc-card">
              <div className="da-svc-top da-c-amber"></div>
              <div className="da-svc-body">
                <span className="da-svc-tag">Deep Learning</span>
                <h3>Redes neuronales aplicadas</h3>
                <p>Implementación de modelos de deep learning para visión, series de tiempo y procesamiento de texto usando las extensiones de KNIME.</p>
              </div>
            </div>
            <div className="da-svc-card">
              <div className="da-svc-top da-c-violet"></div>
              <div className="da-svc-body">
                <span className="da-svc-tag">Automatización</span>
                <h3>Flujos automatizados y despliegue</h3>
                <p>Programación de workflows recurrentes y publicación de resultados en dashboards o APIs conectadas a tus sistemas actuales.</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "52px" }}>
            <h3 style={{ marginBottom: "20px" }}>Stack tecnológico</h3>
            <div className="da-tech-stack">
              <div className="da-tech-item">KNIME Analytics</div>
              <div className="da-tech-item">Python</div>
              <div className="da-tech-item">TensorFlow</div>
              <div className="da-tech-item">scikit-learn</div>
              <div className="da-tech-item">Pandas</div>
              <div className="da-tech-item">SQL</div>
              <div className="da-tech-item">Power BI</div>
              <div className="da-tech-item">Tableau</div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section da-alt" id="portafolio">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// portafolio</span>
            <h2>Trabajos realizados</h2>
            <p>Una selección de proyectos exitosos que demuestran nuestra experiencia y capacidad de entrega.</p>
          </div>
          <div className="da-portfolio-grid">
            <div className="da-project-card">
              <div className="da-project-thumb">
                <svg viewBox="0 0 300 160" style={{ width: "80%", height: "80%" }}>
                  <rect x="20" y="40" width="60" height="80" fill="#5B9DF9" opacity="0.3" />
                  <rect x="100" y="30" width="60" height="90" fill="#4FD1C5" opacity="0.3" />
                  <rect x="180" y="50" width="60" height="70" fill="#F5A623" opacity="0.3" />
                </svg>
              </div>
              <div className="da-project-body">
                <span className="da-project-type">Machine Learning</span>
                <h3 className="da-project-title">Predicción de Demanda</h3>
                <p className="da-project-desc">Modelo de pronóstico de ventas para empresa minorista, reduciendo costos de inventario en 22%.</p>
                <div className="da-project-tags">
                  <span className="da-tag">Python</span>
                  <span className="da-tag">Regresión</span>
                </div>
              </div>
            </div>
            <div className="da-project-card">
              <div className="da-project-thumb">
                <svg viewBox="0 0 300 160">
                  <circle cx="75" cy="80" r="30" fill="#B18CFF" opacity="0.3" />
                  <circle cx="150" cy="70" r="25" fill="#4FD1C5" opacity="0.3" />
                  <circle cx="225" cy="85" r="28" fill="#5B9DF9" opacity="0.3" />
                </svg>
              </div>
              <div className="da-project-body">
                <span className="da-project-type">Deep Learning</span>
                <h3 className="da-project-title">Clasificación de Imágenes</h3>
                <p className="da-project-desc">Red neuronal CNN para detección de anomalías en línea de producción con 96.5% de precisión.</p>
                <div className="da-project-tags">
                  <span className="da-tag">TensorFlow</span>
                  <span className="da-tag">CNN</span>
                </div>
              </div>
            </div>
            <div className="da-project-card">
              <div className="da-project-thumb">
                <svg viewBox="0 0 300 160">
                  <path d="M 20 140 Q 75 40, 130 100 T 240 80" stroke="#4FD1C5" strokeWidth="3" fill="none" opacity="0.3" />
                </svg>
              </div>
              <div className="da-project-body">
                <span className="da-project-type">Data Engineering</span>
                <h3 className="da-project-title">ETL Automatizado</h3>
                <p className="da-project-desc">Pipeline de transformación de datos en tiempo real para análisis de comportamiento de usuarios.</p>
                <div className="da-project-tags">
                  <span className="da-tag">KNIME</span>
                  <span className="da-tag">SQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// testimonios</span>
            <h2>Lo que dicen nuestros clientes</h2>
          </div>
          <div className="da-testimonials-grid">
            <div className="da-testimonial-card">
              <p className="da-testimonial-text">"Darden Analitycs transformó nuestros procesos de datos. La implementación fue rápida y el equipo siempre estuvo disponible para consultas."</p>
              <div className="da-testimonial-author">
                <div className="da-testimonial-avatar" style={{ background: "rgba(91,157,249,0.15)", color: "var(--blue)" }}>RC</div>
                <div className="da-testimonial-info">
                  <h4>Roberto Castro</h4>
                  <span>CEO, Tech Solutions SA</span>
                </div>
              </div>
            </div>
            <div className="da-testimonial-card">
              <p className="da-testimonial-text">"Su experiencia en Deep Learning fue clave. El modelo que desarrollaron mejoró nuestra tasa de predicción en un 18%."</p>
              <div className="da-testimonial-author">
                <div className="da-testimonial-avatar" style={{ background: "rgba(79,209,197,0.15)", color: "var(--teal)" }}>ML</div>
                <div className="da-testimonial-info">
                  <h4>María López</h4>
                  <span>Director Analítica, InnovateCorp</span>
                </div>
              </div>
            </div>
            <div className="da-testimonial-card">
              <p className="da-testimonial-text">"Profesionales, puntuales y con excelente manejo de KNIME. Recomendamos sin dudarlo a Darden Analitycs a cualquier empresa."</p>
              <div className="da-testimonial-author">
                <div className="da-testimonial-avatar" style={{ background: "rgba(245,166,35,0.15)", color: "var(--amber)" }}>AC</div>
                <div className="da-testimonial-info">
                  <h4>Andrés Córdoba</h4>
                  <span>Manager Tecnología, DataFirst Ltd</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section da-alt" id="nosotros">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// quiénes somos</span>
            <h2>Un equipo que piensa en flujos, no en tareas sueltas</h2>
          </div>
          <div className="da-about-grid">
            <div className="da-about-col">
              <h3>Misión</h3>
              <p>Ayudar a empresas de cualquier tamaño a tomar decisiones basadas en datos, diseñando soluciones de analítica avanzada accesibles, explicables y sostenibles en el tiempo.</p>
              <h3>Visión</h3>
              <p>Ser la consultora de referencia en Latinoamérica para la adopción de Machine Learning y Deep Learning sobre plataformas low-code como KNIME.</p>
            </div>
            <div className="da-about-col">
              <h3>Nuestro equipo</h3>
              <p>Un grupo multidisciplinario de científicos de datos, ingenieros y consultores de negocio.</p>
              <div className="da-team-row">
                <div className="da-team-card">
                  <div className="da-avatar" style={{ background: "rgba(91,157,249,0.15)", color: "var(--blue)" }}>MD</div>
                  <h4>María Duarte</h4>
                  <span>Data Science Lead</span>
                </div>
                <div className="da-team-card">
                  <div className="da-avatar" style={{ background: "rgba(79,209,197,0.15)", color: "var(--teal)" }}>JR</div>
                  <h4>Javier Rovira</h4>
                  <span>ML Engineer</span>
                </div>
                <div className="da-team-card">
                  <div className="da-avatar" style={{ background: "rgba(245,166,35,0.15)", color: "var(--amber)" }}>CL</div>
                  <h4>Carla López</h4>
                  <span>Consultora de Negocio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section" id="blog">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// blog</span>
            <h2>Ideas sobre analítica y KNIME</h2>
            <p>Artículos breves para entender cómo aplicar Machine Learning y Deep Learning en problemas reales.</p>
          </div>
          <div className="da-blog-grid">
            <div className="da-blog-card">
              <div className="da-blog-thumb">
                <svg viewBox="0 0 300 130">
                  <polyline points="0,100 40,80 80,90 120,50 160,60 200,30 240,45 300,10" fill="none" stroke="#4FD1C5" strokeWidth="2" />
                </svg>
              </div>
              <div className="da-blog-body">
                <span className="da-blog-date">12 jul. 2026</span>
                <h3>5 nodos de KNIME que todo analista debería dominar</h3>
                <p>Un recorrido práctico por los bloques más usados para limpiar y transformar datos antes de modelar.</p>
                <a className="da-blog-link" href="#">Leer artículo →</a>
              </div>
            </div>
            <div className="da-blog-card">
              <div className="da-blog-thumb">
                <svg viewBox="0 0 300 130">
                  <circle cx="60" cy="65" r="18" fill="none" stroke="#5B9DF9" strokeWidth="2" />
                  <circle cx="150" cy="40" r="14" fill="none" stroke="#F5A623" strokeWidth="2" />
                  <circle cx="230" cy="80" r="20" fill="none" stroke="#B18CFF" strokeWidth="2" />
                </svg>
              </div>
              <div className="da-blog-body">
                <span className="da-blog-date">03 jul. 2026</span>
                <h3>Machine Learning vs. Deep Learning: cuándo usar cada uno</h3>
                <p>Criterios prácticos para elegir el enfoque correcto según el volumen y tipo de datos disponibles.</p>
                <a className="da-blog-link" href="#">Leer artículo →</a>
              </div>
            </div>
            <div className="da-blog-card">
              <div className="da-blog-thumb">
                <svg viewBox="0 0 300 130">
                  <rect x="20" y="70" width="20" height="40" fill="#4FD1C5" />
                  <rect x="60" y="50" width="20" height="60" fill="#5B9DF9" />
                  <rect x="100" y="30" width="20" height="80" fill="#F5A623" />
                  <rect x="140" y="55" width="20" height="55" fill="#B18CFF" />
                </svg>
              </div>
              <div className="da-blog-body">
                <span className="da-blog-date">21 jun. 2026</span>
                <h3>Cómo automatizar reportes con workflows de KNIME</h3>
                <p>Guía paso a paso para programar flujos recurrentes y enviar resultados directamente a tu equipo.</p>
                <a className="da-blog-link" href="#">Leer artículo →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="da-section da-alt" id="contacto">
        <div className="da-wrap">
          <div className="da-sec-head">
            <span className="da-sec-tag">// contáctanos</span>
            <h2>Conectemos tu primer nodo</h2>
            <p>Cuéntanos sobre tu proyecto y te responderemos en menos de 48 horas hábiles.</p>
          </div>
          <div className="da-contact-grid">
            <form onSubmit={handleSubmit}>
              <div className="da-field">
                <label htmlFor="nombre">Nombre completo</label>
                <input type="text" id="nombre" name="nombre" value={form.nombre} onChange={handleChange} required />
              </div>
              <div className="da-field">
                <label htmlFor="correo">Correo electrónico</label>
                <input type="email" id="correo" name="correo" value={form.correo} onChange={handleChange} required />
              </div>
              <div className="da-field">
                <label htmlFor="empresa">Empresa</label>
                <input type="text" id="empresa" name="empresa" value={form.empresa} onChange={handleChange} />
              </div>
              <div className="da-field">
                <label htmlFor="industria">Industria</label>
                <select id="industria" name="industria" value={form.industria} onChange={handleChange}>
                  <option value="">Selecciona una industria</option>
                  <option value="retail">Retail</option>
                  <option value="finanzas">Finanzas</option>
                  <option value="manufactura">Manufactura</option>
                  <option value="salud">Salud</option>
                  <option value="tecnologia">Tecnología</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="da-field">
                <label htmlFor="presupuesto">Rango de presupuesto</label>
                <select id="presupuesto" name="presupuesto" value={form.presupuesto} onChange={handleChange}>
                  <option value="">Selecciona un rango</option>
                  <option value="5k-15k">$5,000 - $15,000</option>
                  <option value="15k-50k">$15,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k+">$100,000+</option>
                </select>
              </div>
              <div className="da-field">
                <label htmlFor="mensaje">Cuéntanos sobre tu proyecto</label>
                <textarea id="mensaje" name="mensaje" value={form.mensaje} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="da-btn-primary">Enviar mensaje</button>
              {sent && <p className="da-form-status">✓ Gracias, hemos recibido tu mensaje. Te contactaremos pronto.</p>}
            </form>
            <div className="da-contact-info-card">
              <h3>Información de contacto</h3>
              <div className="da-info-row"><div><b>Correo</b>contacto@darden-analitycs.com</div></div>
              <div className="da-info-row"><div><b>Teléfono</b>+504 9999-0000</div></div>
              <div className="da-info-row"><div><b>Ubicación</b>San Pedro Sula, Honduras (atención remota en toda LATAM)</div></div>
              <div className="da-info-row"><div><b>Horario</b>Lunes a viernes, 8:00 a.m. – 5:00 p.m.</div></div>
              <div style={{ marginTop: "24px" }}>
                <h3 style={{ color: "var(--teal)", marginBottom: "12px" }}>Síguenos</h3>
                <div className="da-social-links">
                  <a href="#" className="da-social-link" title="LinkedIn">in</a>
                  <a href="#" className="da-social-link" title="Twitter">𝕏</a>
                  <a href="#" className="da-social-link" title="GitHub">⚙</a>
                  <a href="#" className="da-social-link" title="Email">✉</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="da-footer">
        <div className="da-wrap">
          <div className="da-footer-row">
            <div className="da-footer-section">
              <span style={{ color: "var(--text)", fontWeight: "600" }}>Darden Analitycs</span>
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
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: "20px", textAlign: "center", color: "var(--muted)", fontSize: "0.8rem" }}>
            © 2026 Darden Analitycs. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
