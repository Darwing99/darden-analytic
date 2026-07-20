import { Button } from "../../shared/Button";

export function Hero() {
  return (
    <section className="da-hero">
      <div className="da-wrap">
        <span className="da-eyebrow">Consultoría en analítica avanzada</span>
        <h1>
          Convertimos tus datos en flujos de <em>decisiones inteligentes</em>,
          nodo por nodo.
        </h1>
        <p className="da-lead">
          Diseñamos e implementamos modelos de Machine Learning y Deep Learning
          sobre KNIME, desde la ingesta de datos hasta el despliegue en
          producción.
        </p>
        <div className="da-hero-actions">
          <Button href="#contacto">Solicitar propuesta</Button>
          <Button href="#servicios" variant="ghost">
            Ver servicios
          </Button>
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
  );
}
