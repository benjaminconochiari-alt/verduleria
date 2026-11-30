# Verdulería Fresca

Demostración mobile-first de catálogo para verdulería. Incluye catálogo completo, categorías, buscador, promociones, carrito y envío del pedido por WhatsApp.

## Vista previa

Abrí `index.html` directamente o publicá el repositorio con GitHub Pages.

## Conexión con Google Sheets

1. Creá una hoja con esta cabecera en la fila 1:

```text
nombre,categoria,precio,precio_anterior,unidad,oferta,imagen
```

2. En Google Sheets elegí **Archivo → Compartir → Publicar en la web**.
3. Seleccioná la hoja y formato **Valores separados por comas (.csv)**.
4. Pegá el enlace publicado en `SHEETS_CSV_URL` dentro de `app.js`.

Mientras no haya enlace configurado, la página usa un catálogo de ejemplo.

## WhatsApp

Reemplazá `WHATSAPP_NUMBER` en `app.js` por el número real con código de país, sin `+` ni espacios.
