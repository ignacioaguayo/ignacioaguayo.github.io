# Cómo editar el portafolio

Todo lo que cambia está en dos lugares:

- `contenido.js`: textos, datos, proyectos e investigaciones.
- `img/`: tus imágenes.

Las carpetas `css/` y `js/` son el diseño y el funcionamiento; no hace falta tocarlas.

## Agregar un proyecto o una investigación

1. Exporta las imágenes en JPG o WebP y guárdalas en `img/`. Usa nombres sin espacios, tildes ni ñ: `007-planta.jpg`.
   Tamaño sugerido: 2400 px de ancho para visuales y 4000 px para láminas con texto o detalle.
2. Abre `contenido.js` con el Bloc de notas o VS Code.
3. Copia este bloque justo después de `const PROYECTOS = [` (o de `const INVESTIGACIONES = [`). Lo primero de la lista aparece primero en la página.

```js
  {
    num: "007", titulo: "Nombre del proyecto", lugar: "Santiago, Chile",
    tipo: "Vivienda", curso: "Taller 5", programas: "Rhino, AutoCAD", equipo: "",
    texto: "Descripción breve.",
    mas: "Texto que aparece al pulsar +. Déjalo como \"\" si no lo usas.",
    imagenes: [
      { src: "img/007-render.jpg", seccion: "Visuales", pie: "Vista desde el acceso" },
      { src: "img/007-planta.jpg", seccion: "Planimetría", pie: "Planta primer nivel" }
    ]
  },
```

4. Guarda y abre `index.html` con doble clic para revisar.

Detalles:

- La primera imagen es la portada.
- La sección Investigaciones aparece sola en el menú cuando agregas la primera.
- `num` no se puede repetir.
- Opcional: agrega `grande: "img/archivo.jpg"` a una imagen para que el visor con zoom use una versión de más resolución (mira el proyecto 001).
- Para escribir varios párrafos en `mas`, encierra el texto entre acentos graves (`` ` ``) en vez de comillas y deja una línea en blanco entre ellos.
- Los filtros salen solos de `tipo`: si escribes un tipo nuevo, aparece su botón.
- Los datos vacíos (`""`) no se muestran.
- Si aparece un aviso de error, casi siempre falta una coma entre bloques o una comilla.

Para eliminar un proyecto, borra su bloque completo, desde `{` hasta `},`.

## Publicar

La página está en https://ignacioaguayo.github.io y se publica desde el repositorio `ignacioaguayo.github.io` de GitHub.

Para actualizarla:

1. Abre https://github.com/ignacioaguayo/ignacioaguayo.github.io/upload/main
2. Arrastra `contenido.js` y, si hay imágenes nuevas, una carpeta `img` que contenga solo las nuevas, con sus mismas subcarpetas.
3. Pulsa Commit changes. La página se actualiza sola a los pocos minutos.

Sube como máximo unos 24 MB por vez: con 106 MB juntos GitHub rechazó la carga.

Un sitio publicado es visible para cualquiera: no incluyas datos que prefieras mantener privados.
