# HIDROTEX — Sitio de plomería

Sitio Astro de alto rendimiento para un servicio de plomería con base en Texcoco y cobertura configurable en CDMX, Estado de México y Morelos.

## Configuración del cliente

Toda la información comercial está centralizada en [`src/data/site.ts`](src/data/site.ts). Antes de publicar para clientes reales, confirmar:

- nombre comercial y logotipo;
- teléfono y número WhatsApp;
- horarios y disponibilidad de emergencia;
- dirección o base operativa;
- testimonios y cualquier indicador de reputación;
- zonas exactas de cobertura.

El formulario no guarda datos. Cuando se configura WhatsApp, abre un mensaje prellenado; mientras el número esté vacío, informa que la activación está pendiente.

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

La URL canónica provisional está en `astro.config.mjs` y `src/data/site.ts`.

## Vista previa

![Vista de escritorio](docs/preview-desktop.png)

La carpeta `docs` también incluye una captura de verificación móvil.
