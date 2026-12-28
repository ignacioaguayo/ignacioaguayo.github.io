/* ============================================================
   CONTENIDO DEL PORTAFOLIO: este es el único archivo que hay que
   editar para cambiar textos, datos y proyectos.

   Las imágenes van en la carpeta  img/  y se citan con   src: "img/..."
   La guía completa, con un bloque para copiar, está en LEEME.md

   "seccion" agrupa las imágenes dentro del proyecto
   (Visuales, Planimetría, Proceso, o la que quieras).
   ============================================================ */

const PERFIL = {
  nombre: "Ignacio Aguayo",
  siglas: "I. Aguayo",
  presentacion: "Arquitectura para resolver carencias y mejorar el habitar de un colectivo.",
  bio: [
    "Estudio Arquitectura en la Facultad de Arquitectura y Urbanismo de la Universidad de Chile. Curso cuarto año y actualmente preparo mi tesis.",
    "Me interesa la arquitectura como un medio para resolver carencias y mejorar el habitar de un colectivo. Este portafolio reúne los proyectos que he desarrollado en ese camino."
  ],
  datos: [
    ["Formación", "Arquitectura, Facultad de Arquitectura y Urbanismo, Universidad de Chile"],
    ["Experiencia", "Festival Ensambla, Chiloé, por los 50 años del programa Chiloé: Territorio, paisaje y cultura del Archipiélago. Diseño y construcción en madera de un quelcún, refugio chilote donde los pescadores se resguardan de la lluvia, con uniones carpinteras tradicionales."],
    ["", "Workshop de construcción en adobe, Estudio INTU. Diseño y construcción de una vivienda sustentable en adobe con estructura de madera."],
    ["Publicaciones", "Representación gráfica (croquis y diagramas) para el libro Habitar el desierto, de Lorenzo Berg y Robert Newcombe."],
    ["Programas", "Rhino, AutoCAD, Revit, Archicad, SketchUp, Twinmotion, Lumion, QGIS, Photoshop, Illustrator, InDesign, Affinity, Excel"],
    ["Idiomas", "Español (nativo), inglés (avanzado)"]
  ],
  // Para cambiar el CV, reemplaza el archivo cv.pdf que está junto a index.html
  enlaces: [
    { texto: "ignacio.aguayo@ug.uchile.cl", url: "mailto:ignacio.aguayo@ug.uchile.cl" },
    { texto: "CV (PDF)", url: "cv.pdf" }
  ]
};

const PROYECTOS = [
  {
    num: "003", titulo: "Intervención Ciclotrón", lugar: "Campus Juan Gómez Millas, Ñuñoa",
    tipo: "Rehabilitación", curso: "Taller 8, Proyecto de licenciatura", programas: "", equipo: "Proyecto individual",
    texto: "El proyecto renueva una preexistencia del campus Juan Gómez Millas: el edificio que albergó el primer ciclotrón de Chile, cuyo valor está en su aporte a las ciencias. La intervención retoma esa vocación y explora la innovación a través de un sistema de limpieza del agua y captación de carbono basado en la fitorremediación que realizan microalgas como Arthrospira platensis y Chlorella vulgaris.",
    mas: `El cultivo de microalgas es el punto de partida, y con él la estructura se transforma en un ecosistema propio. Ambas cepas se alimentan de elementos nocivos para el ser humano y, al mismo tiempo, producen oxígeno y generan biomasa. Los dispositivos de cultivo pueden funcionar así como puntos de limpieza del aire y del agua.

Este sistema impone requisitos al espacio: es la fitorremediación la que conforma la estructura. Se trata de diseñar el vacío y llevar el concepto hacia lo estructural, hacia la liviandad en grandes luces. El edificio se contradice, y ese es el objetivo: superponer retículas estereométricas al hormigón de un edificio pensado para la innovación científica.

La función del vacío se reconfigura cuando el habitar deja de ser solo humano. La propuesta establece un biosceno: un espacio donde distintos organismos vivos coexisten dentro de la cápsula.`,
    imagenes: [
      { src: "img/003/contexto.jpg", grande: "img/003/grande/contexto.jpg", formato: [297, 210], seccion: "Visuales", pie: "Vista del edificio en su contexto" },
      { src: "img/003/fachada-norte.jpg", grande: "img/003/grande/fachada-norte.jpg", formato: [297, 210], seccion: "Visuales", pie: "Fachada norte" },
      { src: "img/003/acceso-postgrado.jpg", grande: "img/003/grande/acceso-postgrado.jpg", formato: [297, 210], seccion: "Visuales", pie: "Acceso a la sala de postgrado" },
      { src: "img/003/cultivo-microalgas.jpg", grande: "img/003/grande/cultivo-microalgas.jpg", formato: [297, 210], seccion: "Visuales", pie: "Pasarela de cultivo de microalgas" },
      { src: "img/003/acceso-cowork.jpg", grande: "img/003/grande/acceso-cowork.jpg", formato: [297, 210], seccion: "Visuales", pie: "Acceso al cowork y laboratorios" },
      { src: "img/003/oficinas.jpg", grande: "img/003/grande/oficinas.jpg", formato: [297, 210], seccion: "Visuales", pie: "Oficinas" },
      { src: "img/003/estrategias.jpg", grande: "img/003/grande/estrategias.jpg", formato: [297, 210], seccion: "Estrategias", pie: "Estrategias de diseño" },
      { src: "img/003/zonificacion.jpg", grande: "img/003/grande/zonificacion.jpg", formato: [210, 297], seccion: "Estrategias", pie: "Estrategias de zonificación" },
      { src: "img/003/captacion-carbono.jpg", grande: "img/003/grande/captacion-carbono.jpg", formato: [297, 210], seccion: "Estrategias", pie: "Sistema de captación de carbono" },
      { src: "img/003/asoleamiento.jpg", grande: "img/003/grande/asoleamiento.jpg", formato: [297, 210], seccion: "Estrategias", pie: "Asoleamiento" },
      { src: "img/003/axo-contexto.jpg", grande: "img/003/grande/axo-contexto.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Axonométrica de contexto" },
      { src: "img/003/planta-1.jpg", grande: "img/003/grande/planta-1.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Planta primer nivel" },
      { src: "img/003/planta-2.jpg", grande: "img/003/grande/planta-2.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Planta segundo nivel" },
      { src: "img/003/planta-3.jpg", grande: "img/003/grande/planta-3.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Planta tercer nivel" },
      { src: "img/003/corte-fugado.jpg", grande: "img/003/grande/corte-fugado.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Corte fugado" },
      { src: "img/003/elevacion-norte.jpg", grande: "img/003/grande/elevacion-norte.jpg", formato: [297, 210], seccion: "Planimetría", pie: "Elevación norte" },
      { src: "img/003/elevacion-oeste.jpg", grande: "img/003/grande/elevacion-oeste.jpg", formato: [9105, 3097], seccion: "Planimetría", pie: "Elevación oeste" },
      { src: "img/003/axo-explotada.jpg", grande: "img/003/grande/axo-explotada.jpg", formato: [210, 297], seccion: "Sistema constructivo", pie: "Axonométrica explotada" },
      { src: "img/003/escantillon.jpg", grande: "img/003/grande/escantillon.jpg", formato: [210, 297], seccion: "Sistema constructivo", pie: "Escantillón" },
      { src: "img/003/detalle-union.jpg", grande: "img/003/grande/detalle-union.jpg", formato: [297, 210], seccion: "Sistema constructivo", pie: "Detalle de unión, retícula estereométrica" },
      { src: "img/003/detalle-fundaciones.jpg", grande: "img/003/grande/detalle-fundaciones.jpg", formato: [297, 210], seccion: "Sistema constructivo", pie: "Detalle de fundaciones" }
    ]
  },
  {
    num: "002", titulo: "Biorrefinería", lugar: "Puerto Williams, Isla Navarino",
    tipo: "Industria", curso: "Taller 7", programas: "", equipo: "En conjunto con Ernesto Grandón y Livia Raspa",
    texto: "En Puerto Williams el acceso a la electricidad es escaso por la lejanía con el continente, y el gas llega en galones que se entregan según la necesidad. El proyecto aborda la innovación industrial desde este caso: una plataforma marina que cultiva huiro, alga propia de los bosques submarinos del sur de Chile, para producir biogás. Se plantea como un modelo replicable, capaz de dotar de gas y electricidad a las localidades insulares del extremo sur del país.",
    mas: `La plataforma se organiza en torno a una torre central que contiene la circulación vertical y sostiene una grúa. Seis módulos triangulares de estereoestructura forman el piso habitable, un hexágono de 60 metros por lado, bajo una cubierta de tres hexágonos de malla espacial.

Alrededor, brazos de marcos hexagonales sostienen las redes donde se fijan y crecen las algas.

Bajo el agua, la estructura se basa en el sistema de flotadores TLP: cilindros estancos dan la flotabilidad y mantienen tensados los tendones, anclados con pilotes al fondo marino.`,
    imagenes: [
      { src: "img/002/plataforma-mar.jpg", grande: "img/002/grande/plataforma-mar.jpg", formato: [2, 1], seccion: "Visuales", pie: "Muelle de carga bajo la plataforma" },
      { src: "img/002/vista-frontal.jpg", grande: "img/002/grande/vista-frontal.jpg", formato: [1, 1], seccion: "Visuales", pie: "Vista frontal desde el mar" },
      { src: "img/002/patio-de-carga.jpg", grande: "img/002/grande/patio-de-carga.jpg", formato: [1, 1], seccion: "Visuales", pie: "Patio de carga y grúa" },
      { src: "img/002/exterior-vidriado.jpg", grande: "img/002/grande/exterior-vidriado.jpg", formato: [2, 1], seccion: "Visuales", pie: "Fachada vidriada" },
      { src: "img/002/interior-industrial.jpg", grande: "img/002/grande/interior-industrial.jpg", formato: [1, 1], seccion: "Visuales", pie: "Interior de la planta" },
      { src: "img/002/vista-sumergida.jpg", grande: "img/002/grande/vista-sumergida.jpg", formato: [1, 2], seccion: "Visuales", pie: "Vista sobre y bajo el agua" },
      { src: "img/002/axo.jpg", grande: "img/002/grande/axo.jpg", formato: [7140, 5188], seccion: "Planimetría", pie: "Axonométrica general" },
      { src: "img/002/plantas.jpg", grande: "img/002/grande/plantas.jpg", formato: [2, 1], seccion: "Planimetría", pie: "Plantas" },
      { src: "img/002/corte.jpg", grande: "img/002/grande/corte.jpg", formato: [2, 1], seccion: "Planimetría", pie: "Corte" },
      { src: "img/002/axo-explotada.jpg", grande: "img/002/grande/axo-explotada.jpg", formato: [4317, 6496], seccion: "Sistema constructivo", pie: "Axonométrica explotada, sistemas despiezados" },
      { src: "img/002/escantillon.jpg", grande: "img/002/grande/escantillon.jpg", formato: [10264, 6496], seccion: "Sistema constructivo", pie: "Escantillón y lista técnica de materiales" }
    ]
  },
  {
    num: "001", titulo: "Microradicación", lugar: "Ejercicio teórico, Operación Sitio",
    tipo: "Vivienda", curso: "Taller 6", programas: "", equipo: "En conjunto con Alfonso Zelaya y Ernesto Grandón",
    texto: "Vivienda social diseñada desde la microradicación: densificar los lotes de la Operación Sitio para que familias que hoy viven hacinadas, y que suelen mantener una relación de parentesco, puedan habitarlos en viviendas propias. Es un ejercicio teórico, sin un emplazamiento específico, que explora posibles tipologías a partir de dos alternativas: un edificio medianero y un edificio esquina.",
    mas: `En ambos casos, un departamento ocupa la primera planta y dos dúplex se desarrollan en los niveles superiores. Los baños se agrupan en vertical para unificar las zonas húmedas, y el volumen se retranquea para dar acceso a los dúplex desde el segundo piso.

El edificio medianero lleva la cabida al extremo: dos viviendas de 73 m² y una de 90 m², con nueve habitaciones para quince habitantes. El espacio comunitario se fragmenta en superficies acotadas, cada una con un uso propio, para fomentar su cuidado.

El edificio esquina abre un local comercial hacia la calle y traslada al tercer piso la habitación que ese local reemplaza. Suma además un quincho, vegetación y una lavandería con ventilación cruzada en el segundo piso.`,
    imagenes: [
      { src: "img/001/render.jpg", grande: "img/001/grande/render.jpg", formato: [100, 49], seccion: "Visuales", pie: "Acceso a los dúplex y patio común" },
      { src: "img/001/medianero-axo.jpg", grande: "img/001/grande/medianero-axo.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Axonométrica, edificio medianero" },
      { src: "img/001/medianero-estrategia.jpg", grande: "img/001/grande/medianero-estrategia.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Estrategia de microradicación" },
      { src: "img/001/medianero-planta-1.jpg", grande: "img/001/grande/medianero-planta-1.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Planta primer nivel, edificio medianero" },
      { src: "img/001/medianero-planta-2.jpg", grande: "img/001/grande/medianero-planta-2.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Planta segundo nivel, edificio medianero" },
      { src: "img/001/medianero-planta-3.jpg", grande: "img/001/grande/medianero-planta-3.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Planta tercer nivel, edificio medianero" },
      { src: "img/001/medianero-corte.jpg", grande: "img/001/grande/medianero-corte.jpg", formato: [297, 210], seccion: "Edificio medianero", pie: "Corte, edificio medianero" },
      { src: "img/001/esquina-axo.jpg", grande: "img/001/grande/esquina-axo.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Axonométrica, edificio esquina" },
      { src: "img/001/esquina-estrategia.jpg", grande: "img/001/grande/esquina-estrategia.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Estrategias de diseño, edificio esquina" },
      { src: "img/001/esquina-planta-1.jpg", grande: "img/001/grande/esquina-planta-1.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Planta primer nivel, edificio esquina" },
      { src: "img/001/esquina-planta-2.jpg", grande: "img/001/grande/esquina-planta-2.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Planta segundo nivel, edificio esquina" },
      { src: "img/001/esquina-planta-3.jpg", grande: "img/001/grande/esquina-planta-3.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Planta tercer nivel, edificio esquina" },
      { src: "img/001/esquina-corte.jpg", grande: "img/001/grande/esquina-corte.jpg", formato: [297, 210], seccion: "Edificio esquina", pie: "Corte, edificio esquina" }
    ]
  }
];

/* Mismo formato que PROYECTOS. Mientras esté vacía, la sección no aparece en la página. El "num" no se puede repetir en ninguna de las dos listas. */
const INVESTIGACIONES = [];
