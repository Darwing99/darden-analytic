import { useState } from "react";
import { Button } from "../../shared/Button";

export function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
    empresa: "",
    presupuesto: "",
    industria: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(
      () =>
        setForm({
          nombre: "",
          correo: "",
          mensaje: "",
          empresa: "",
          presupuesto: "",
          industria: "",
        }),
      3000
    );
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section className="da-section da-alt" id="contacto">
      <div className="da-wrap">
        <div className="da-sec-head">
          <span className="da-sec-tag">// contáctanos</span>
          <h2>Conectemos tu primer nodo</h2>
          <p>
            Cuéntanos sobre tu proyecto y te responderemos en menos de 48 horas
            hábiles.
          </p>
        </div>
        <div className="da-contact-grid">
          <form onSubmit={handleSubmit}>
            <div className="da-field">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="da-field">
              <label htmlFor="correo">Correo electrónico</label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                required
              />
            </div>
            <div className="da-field">
              <label htmlFor="empresa">Empresa</label>
              <input
                type="text"
                id="empresa"
                name="empresa"
                value={form.empresa}
                onChange={handleChange}
              />
            </div>
            <div className="da-field">
              <label htmlFor="industria">Industria</label>
              <select
                id="industria"
                name="industria"
                value={form.industria}
                onChange={handleChange}
              >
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
              <select
                id="presupuesto"
                name="presupuesto"
                value={form.presupuesto}
                onChange={handleChange}
              >
                <option value="">Selecciona un rango</option>
                <option value="5k-15k">$5,000 - $15,000</option>
                <option value="15k-50k">$15,000 - $50,000</option>
                <option value="50k-100k">$50,000 - $100,000</option>
                <option value="100k+">$100,000+</option>
              </select>
            </div>
            <div className="da-field">
              <label htmlFor="mensaje">Cuéntanos sobre tu proyecto</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <Button href="#" className="da-btn-primary" onClick={handleSubmit}>
              Enviar mensaje
            </Button>
            {sent && (
              <p className="da-form-status">
                ✓ Gracias, hemos recibido tu mensaje. Te contactaremos pronto.
              </p>
            )}
          </form>
          <div className="da-contact-info-card">
            <h3>Información de contacto</h3>
            <div className="da-info-row">
              <div>
                <b>Correo</b>contacto@darden-analitycs.com
              </div>
            </div>
            <div className="da-info-row">
              <div>
                <b>Teléfono</b>+504 9999-0000
              </div>
            </div>
            <div className="da-info-row">
              <div>
                <b>Ubicación</b>San Pedro Sula, Honduras (atención remota en
                toda LATAM)
              </div>
            </div>
            <div className="da-info-row">
              <div>
                <b>Horario</b>Lunes a viernes, 8:00 a.m. – 5:00 p.m.
              </div>
            </div>
            <div style={{ marginTop: "24px" }}>
              <h3 style={{ color: "var(--teal)", marginBottom: "12px" }}>
                Síguenos
              </h3>
              <div className="da-social-links">
                <a href="#" className="da-social-link" title="LinkedIn">
                  in
                </a>
                <a href="#" className="da-social-link" title="Twitter">
                  𝕏
                </a>
                <a href="#" className="da-social-link" title="GitHub">
                  ⚙
                </a>
                <a href="#" className="da-social-link" title="Email">
                  ✉
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
