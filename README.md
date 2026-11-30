# Verdulería Fresca

Demo estática mobile-first para catálogo, promociones y pedidos por WhatsApp.

## Catálogo y Google Sheets

La cabecera actual de la hoja es:

```text
nombre,categoria,precio,precio_anterior,unidad,oferta,imagen,etiqueta,stock
```

Las primeras siete columnas conservan el esquema anterior. `etiqueta` y `stock` son opcionales; para `stock` se interpreta `no`, `false`, `0` o `sin stock` como agotado. Publicá la hoja como CSV y pegá la URL en `SHEETS_CSV_URL` en `app.js`. Las categorías se agrupan en la navegación como Frutas, Verduras, Almacén y Bolsones / Combos.

## Presentaciones

Los productos vendidos por kilo permiten seleccionar 1 kg, 500 g o 250 g y el subtotal se calcula según el precio por kilo. Los productos de paquete/unidad conservan su presentación cargada. Revisá las presentaciones de ejemplo antes de usar precios reales.

## WhatsApp

Reemplazá `WHATSAPP_NUMBER` en `app.js` por el número del comercio en formato internacional, sin `+` ni espacios. El checkout genera el pedido con presentación, cantidad, subtotal estimado y campos para dirección y forma de pago.

## Datos del comercio y fotos

La información de reparto, zonas, costos y políticas debe confirmarse con el comercio antes de publicar como definitiva. La demo invita a consultar esos datos por WhatsApp. Las imágenes actuales son ilustrativas de Unsplash; reemplazalas por fotos propias autorizadas para representar la mercadería real.

## Dominio y vista previa

Los metadatos Open Graph están configurados con la URL actual de GitHub Pages y una imagen ilustrativa. Para dominio propio, primero registrá/contratá el dominio y configurá DNS hacia GitHub Pages; después actualizá `og:url` y configurá el dominio en **Settings → Pages → Custom domain**. No se puede activar un dominio sin conocer el dominio registrado y tener acceso a su DNS.
