# Darden Analitycs — Portafolio de trabajos con IA Generativa

Proyecto React (Vite) para la Actividad #1: "Portafolio de trabajos con Inteligencia
Artificial Generativa para empresa consultora de KNIME".

## Contenido

- `src/components/DardenAnalitycs.jsx` — sitio web de la consultora (Inicio, Servicios,
  Quiénes somos, Blog, Contáctanos)
- `src/components/PromptsPortfolio.jsx` — sección con los prompts utilizados en cada
  herramienta de IA Generativa (carta, presentación, logo, imagen, audio, sitio web)

## Cómo ejecutarlo

1. Instala las dependencias:
   ```
   npm install
   ```
2. Levanta el servidor de desarrollo:
   ```
   npm run dev
   ```
3. Abre la URL que muestra la terminal (normalmente http://localhost:5173)

## Cómo generar la versión de producción

```
npm run build
```

Esto crea la carpeta `dist/` lista para desplegar.

## Notas

- Las fuentes (Space Grotesk, Inter, JetBrains Mono) se cargan desde Google Fonts en
  `index.html`, se requiere conexión a internet la primera vez para verlas correctamente.
- El formulario de contacto es solo de interfaz (no envía datos a ningún backend).
