# Jiménez Martí Legal

Web estática hecha con Eleventy. No necesita base de datos ni panel de administración.

## Ponerla en marcha

Con Node 20 o posterior:

    npm install
    npm run ver        # versión de trabajo en http://localhost:8080
    npm run publicar   # genera la web definitiva en _site/

En Windows, la variable de entorno de `ver` se define antes: `set BORRADOR=1` y luego `npx eleventy --serve`.

`_site/` es lo que se sube al alojamiento.

## Datos del despacho

Están todos en `src/_data/despacho.json`. Mientras falte alguno de los obligatorios (teléfono, domicilio, NIF, título y país, proveedores, transferencias de datos), `npm run publicar` se detiene y dice cuál es. Tampoco publica hasta que `textosConfirmados` esté en `true`: antes hay que revisar las frases subrayadas y la lista de áreas de la versión de trabajo.

La fotografía va en `src/img/` y su ruta en `foto`, por ejemplo `/img/retrato.jpg` (vertical, 800 × 1000).

## Fotografías

Las de Valencia son de Unsplash. Su licencia permite el uso comercial sin citar al autor. Están en `src/img/` en WebP, con el color un poco rebajado:

| Archivo | Autor | Página |
|---|---|---|
| ciencias | Thomas K (@thomasthomask) | unsplash.com/photos/UK1HWOif44E |
| virgen | @williamcarletti | unsplash.com/photos/bXOv1gh4eL8 |
| torre | @seenthroughmpk | unsplash.com/photos/0HoSXyNnssQ |
| horizonte | Raúl Mermans García (@raulmermans) | unsplash.com/photos/faoeGT4m_IY |
| agora | João Rodrigues (@joaohfrodrigues) | unsplash.com/photos/K47qSot9WHs |
| centro | @northleg_official | unsplash.com/photos/J9FTErE57S0 |
| cupula | @keano16 | unsplash.com/photos/I5Cr8aavbJo |
| cimborrio | @northleg_official | unsplash.com/photos/L6hpbijfAfQ |
| sombra | @northleg_official | unsplash.com/photos/CvmKwEyUOgQ |
| puerta | @northleg_official | unsplash.com/photos/eU1j2QWXos8 |
| ayuntamiento | @gregoriocavana | unsplash.com/photos/m4_ELPuAD5Y |
| balcones | @mxvandeberge | unsplash.com/photos/wCiri8SVYVw |
| tejados | @travelnow_or_crylater | unsplash.com/photos/7b0EXl2NaE8 |
| arcos | @northleg_official | unsplash.com/photos/bdb4qb3CXOY |
| torres | Ludovico Ceroseis (@ludovico_06) | unsplash.com/photos/123nocdY5zY |

En `centro` se ha borrado un cartel de venta. `compartir.jpg` es la imagen que sale al enviar un enlace por WhatsApp o LinkedIn.

Las de la portada se eligen en `fotos`, en `src/_data/paginas.json`. Las de portada y cabecera miden 2000 px de ancho y llevan una copia de 1000 px terminada en `-m`. En `foto`, un artículo admite cualquiera de las de 2000: ciencias, virgen, torre, horizonte, agora, centro, cupula o cimborrio.

## Textos

Los de la portada, la firma, la forma de trabajo y el contacto están en `src/_data/paginas.json`, y los servicios en `src/_data/servicios.json`, en español y en inglés.

## Versión en inglés

Un cambio en un texto español hay que repetirlo en la parte `en` del mismo archivo. El aviso legal y la privacidad están en `src/en/`. En `despacho.json`, los campos que acaban en `En` son los de la versión inglesa. Los artículos solo salen en español.

## Escribir un artículo

Crea un archivo en `src/articulos/` con este encabezado. El nombre del archivo será la dirección de la página.

    ---
    titulo: "Título del artículo"
    descripcion: Una o dos frases para la lista de artículos y para Google.
    date: 2027-01-15
    foto: cimborrio
    ---

    Texto del artículo. Un título intermedio se escribe con dos almohadillas:

    ## Título intermedio

Con `sinPublicar: true` en el encabezado, el artículo solo se ve en la versión de trabajo. La pestaña Artículos aparece cuando hay al menos uno publicado.
