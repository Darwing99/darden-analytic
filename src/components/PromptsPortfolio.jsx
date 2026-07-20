const prompts = [
  {
    tool: "ChatGPT / Copilot / Gemini",
    deliverable: "Carta de propuesta de servicios",
    color: "var(--blue)",
    text: `Actúa como consultor senior de Darden Analitycs, una empresa consultora especializada en la aplicación de algoritmos de Machine Learning y Deep Learning utilizando la herramienta KNIME. Redacta una carta formal de propuesta de servicios de consultoría dirigida a una empresa cliente que busca implementar analítica predictiva en sus procesos de negocio.

La carta debe incluir:
- Encabezado formal con membrete de Darden Analitycs, fecha y datos del destinatario (ficticios)
- Saludo y párrafo introductorio presentando a Darden Analitycs y su especialidad en KNIME
- Objetivo de la propuesta
- Alcance de los servicios: modelado predictivo, clasificación, clustering, redes neuronales (deep learning) y automatización de flujos de datos con KNIME
- Metodología de trabajo basada en CRISP-DM
- Beneficios esperados para el cliente
- Tiempo estimado de entrega por fase
- Párrafo de cierre profesional con datos de contacto de Darden Analitycs

Tono formal, persuasivo y profesional, sin errores ortográficos ni gramaticales, extensión máxima de una página.`,
  },
  {
    tool: "Gamma",
    deliverable: "Presentación (máx. 10 diapositivas)",
    color: "var(--teal)",
    text: `Genera una presentación de 10 diapositivas para Darden Analitycs, una empresa consultora especializada en Machine Learning y Deep Learning usando KNIME. Estructura exacta:

1. Portada: Darden Analitycs, eslogan "Convertimos tus datos en decisiones inteligentes"
2. Quiénes somos: misión y años de experiencia
3. El problema del cliente: datos dispersos, decisiones sin respaldo analítico
4. Nuestra solución: analítica avanzada con KNIME
5. Servicios: ETL, Machine Learning, Deep Learning, Automatización
6. Metodología de trabajo: CRISP-DM
7. Casos de uso: predicción de demanda, detección de fraude, segmentación de clientes
8. Diferenciadores de Darden Analitycs frente a la competencia
9. Plan de trabajo y tiempos estimados por fase
10. Contáctanos: correo, teléfono y llamado a la acción

Estilo visual corporativo y minimalista, paleta de colores azul oscuro con acentos en verde azulado (teal), íconos relacionados con datos, nodos y tecnología. Tipografía moderna y limpia.`,
  },
  {
    tool: "Bing Image Creator / Leonardo AI / Ideogram",
    deliverable: "Logo",
    color: "var(--amber)",
    text: `Minimalist modern logo for "Darden Analitycs", a data analytics consulting company specialized in Machine Learning and Deep Learning using KNIME. Abstract icon made of three small connected nodes forming a subtle flow pattern, representing a data pipeline. Color palette: dark navy blue and teal/cyan accent. Flat vector style, clean geometric shapes, professional tech branding, no gradients, no realistic textures, white or transparent background, sharp lines, suitable for a corporate website header.`,
  },
  {
    tool: "Bing Image Creator / Leonardo AI / Ideogram",
    deliverable: "Imagen de marketing",
    color: "var(--amber)",
    text: `Professional corporate illustration for Darden Analitycs, a Machine Learning and Deep Learning consulting firm working with KNIME. Show a diverse team of data consultants analyzing predictive dashboards and neural network diagrams on large screens in a modern office. Color scheme: dark navy blue, teal and soft amber accents. Flat digital illustration style, clean and corporate, high resolution, suitable as a hero image for a business website.`,
  },
  {
    tool: "ElevenLabs / Play.ht / ASU Voiceover Generator",
    deliverable: "Audio de 10 segundos (podcast)",
    color: "var(--violet)",
    text: `Texto a convertir en voz (español neutro, tono profesional y confiable, ritmo pausado, duración aproximada de 10 segundos):

"Bienvenidos a Darden Analitycs. Somos expertos en Machine Learning y Deep Learning con KNIME. Convertimos tus datos en decisiones inteligentes."

Configuración sugerida: voz profesional (masculina o femenina), estilo corporativo/institucional, sin efectos adicionales, énfasis natural en "Darden Analitycs".`,
  },
  {
    tool: "ChatGPT / Copilot / Claude",
    deliverable: "Sitio web (HTML de una sola página)",
    color: "var(--blue)",
    text: `Genera el código completo de un sitio web de una sola página en un único archivo HTML (con CSS y JavaScript embebidos, sin dependencias externas que requieran conexión a internet salvo fuentes de Google Fonts vía CDN) para "Darden Analitycs", una empresa consultora especializada en Machine Learning y Deep Learning con KNIME.

El sitio debe incluir, con navegación por menú superior:
1. Inicio: hero con el nombre Darden Analitycs, eslogan "Convertimos tus datos en decisiones inteligentes" y llamado a la acción
2. Servicios: tarjetas con ETL/Ingesta de datos, Machine Learning, Deep Learning y Automatización
3. Quiénes somos: misión, visión y equipo de Darden Analitycs
4. Blog: mínimo 3 artículos de ejemplo con título, imagen/ilustración y resumen breve
5. Contáctanos: formulario con nombre, correo y mensaje (solo interfaz, sin backend) y datos de contacto de Darden Analitycs

Diseño moderno y responsive, paleta azul marino oscuro con acentos en teal/cian y ámbar, tipografía limpia tipo Space Grotesk e Inter, con un elemento visual distintivo representando un flujo de nodos de datos (pipeline). Entrega todo el código en un solo bloque HTML listo para guardar como archivo .html y abrir localmente.`,
  },
];

export default function PromptsPortfolio() {
  return (
    <section className="pp-root" id="prompts">
      <style>{`
        .pp-root{
          background:#0B0F14;
          color:#E8ECF1;
          font-family:'Inter',sans-serif;
          padding:88px 0;
          border-top:1px solid #233042;
        }
        .pp-wrap{max-width:1120px;margin:0 auto;padding:0 28px;}
        .pp-tag{color:#4FD1C5;font-family:'JetBrains Mono',monospace;font-size:0.8rem;margin-bottom:10px;display:block;}
        .pp-root h2{font-family:'Space Grotesk',sans-serif;font-size:clamp(1.6rem,3.5vw,2.3rem);margin-bottom:14px;}
        .pp-root p.pp-sub{color:#8B98A8;max-width:620px;margin-bottom:48px;font-size:1.02rem;}
        .pp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;}
        .pp-card{background:#121821;border:1px solid #233042;border-radius:10px;overflow:hidden;}
        .pp-top{height:5px;}
        .pp-body{padding:22px 24px 24px;}
        .pp-tool{font-family:'JetBrains Mono',monospace;font-size:0.72rem;color:#8B98A8;text-transform:uppercase;letter-spacing:0.06em;}
        .pp-body h3{font-family:'Space Grotesk',sans-serif;font-size:1.05rem;margin:8px 0 14px;}
        .pp-text{
          background:#182230;border:1px solid #233042;border-radius:8px;padding:14px 16px;
          font-family:'JetBrains Mono',monospace;font-size:0.78rem;line-height:1.55;color:#C7D0DB;
          white-space:pre-wrap;max-height:220px;overflow-y:auto;
        }
        .pp-copy{
          margin-top:12px;background:transparent;border:1px solid #233042;color:#4FD1C5;
          padding:8px 14px;border-radius:6px;font-size:0.82rem;cursor:pointer;font-family:'Inter',sans-serif;
        }
        .pp-copy:hover{border-color:#4FD1C5;}
      `}</style>
      <div className="pp-wrap">
        <span className="pp-tag">// portafolio de prompts</span>
        <h2>Prompts utilizados para cada entregable</h2>
        <p className="pp-sub">
          Evidencia del desarrollo asistido por Inteligencia Artificial Generativa: cada tarjeta
          documenta la herramienta usada y el prompt exacto aplicado para producir el entregable.
        </p>
        <div className="pp-grid">
          {prompts.map((p, i) => (
            <div className="pp-card" key={i}>
              <div className="pp-top" style={{ background: p.color }}></div>
              <div className="pp-body">
                <span className="pp-tool">{p.tool}</span>
                <h3>{p.deliverable}</h3>
                <div className="pp-text">{p.text}</div>
                <button
                  className="pp-copy"
                  onClick={() => navigator.clipboard.writeText(p.text)}
                >
                  Copiar prompt
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
