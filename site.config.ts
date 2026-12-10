// Demo de JSG Carpintero (Jesús, Fuenlabrada) sobre «Banco de trabajo» (carpinteria-madera-3).
// Datos de su ficha de Google (10-dic-2026). Jesús dio permiso para usar sus fotos y datos (ysst, 10-dic).
// PROVISIONALES (ver CLIENTE-REAL.md): nombreLegal, NIF (oculto), email (oculto), calle (oculta).
import { defineSiteConfig, type Imagen } from "@andrei-leads/core";

// Fotos de su ficha de Google Maps (permiso: regla de ysst, 10-dic).
const f = (src: string, alt: string): Imagen => ({ src: `/fotos/${src}`, alt, origen: "ficha-google" });
// Fotos de su Instagram @jsg_carpintero, enviadas por ysst (10-dic).
const c = (src: string, alt: string): Imagen => ({ src: `/fotos/${src}`, alt, origen: "cliente" });

export default defineSiteConfig({
  negocio: {
    nombre: "JSG Carpintero",
    nombreLegal: "JSG Carpintero", // PROVISIONAL: nombre fiscal real
    nif: "B00000000", // PROVISIONAL (oculto en el pie)
    sector: "Carpintería",
    logo: { src: "/fotos/logo.png", alt: "Logotipo de JSG Carpintero", origen: "cliente" },
    descripcionCorta: "Carpintero en Fuenlabrada: puertas de interior, armarios, vestidores, sillas de cuerda y piezas torneadas, con instalación limpia y ajustes perfectos.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34626174408",
    whatsapp: "+34626174408", // confirmado por ysst (10-dic)
    email: "info@jsgcarpintero.example", // PROVISIONAL (oculto)
    direccion: { calle: "Por confirmar", cp: "28943", ciudad: "Fuenlabrada", provincia: "Madrid" }, // calle PROVISIONAL (oculta)
    coordenadas: { lat: 40.285053, lng: -3.79922 },
    horario: [{ dias: ["lunes", "martes", "miercoles", "jueves", "viernes"], abre: "08:00", cierra: "18:00" }],
    urgencias24h: false,
    fichaGoogle: "https://www.google.com/maps/place/?q=place_id:ChIJPbFDcB2LQQ0R457B-Uh1YuI",
  },
  zonas: [],
  servicios: [
    {
      titulo: "Puertas de interior",
      slug: "puertas-de-interior",
      descripcion: "Cambio de las puertas de paso de toda la casa: lacadas en blanco, de roble o con cristales, con su instalación y ajuste.",
      incluye: ["Medición de cada hueco", "Instalación", "Ajuste de hojas y herrajes", "Limpieza al terminar"],
      imagenes: [
        f("puerta-roble-lisa.jpg", "Puerta de interior de roble con tapajuntas"),
        f("puerta-blanca-lacada.jpg", "Puerta de interior lacada en blanco con rayas horizontales"),
        f("puerta-roble-cristales.jpg", "Puerta de roble con tres cristales"),
      ],
    },
    {
      titulo: "Armarios empotrados y vestidores",
      slug: "armarios-y-vestidores",
      descripcion: "Armarios hechos a la medida del hueco, de puertas correderas o abatibles, y vestidores completos.",
      incluye: ["Medición en casa", "Instalación", "Ajuste de puertas", "Limpieza al terminar"],
      imagenes: [
        f("armario-correderas-madera.jpg", "Armario empotrado de puertas correderas de madera"),
        f("armario-empotrado-blanco.jpg", "Armario empotrado blanco de puertas correderas"),
        f("vestidor-blanco.jpg", "Vestidor blanco con armarios hasta el techo"),
      ],
    },
    {
      titulo: "Puertas ocultas y paneles",
      slug: "puertas-ocultas-y-paneles",
      descripcion: "Paredes revestidas de madera con la puerta enrasada en el panel y bisagras ocultas.",
      imagenes: [
        f("panel-puerta-oculta.jpg", "Pared revestida de madera de suelo a techo con la puerta integrada"),
        f("bisagra-oculta.jpg", "Bisagra oculta en el canto de una puerta de madera"),
      ],
    },
    {
      titulo: "Sillas y asientos de cuerda",
      slug: "sillas-y-asientos-de-cuerda",
      descripcion: "Asientos de cuerda tejidos a mano para sillas nuevas y antiguas.",
      imagenes: [
        c("silla-tallada-cuerda.jpg", "Silla de madera tallada con el asiento de cuerda nuevo"),
        c("silla-haya-cuerda.jpg", "Silla de haya con asiento de cuerda tejido"),
      ],
    },
    {
      titulo: "Torneado y piezas a mano",
      slug: "torneado-y-piezas-a-mano",
      descripcion: "Piezas torneadas en madera, como peonzas, y mangos nuevos para herramientas.",
      imagenes: [
        c("peonzas-torneadas.jpg", "Seis peonzas de madera torneadas"),
        c("piezas-torneadas.jpg", "Piezas torneadas en maderas distintas"),
        c("hacha-mango-nogal.jpg", "Hacha con mango nuevo de madera"),
      ],
    },
    {
      titulo: "Cocinas, suelos de vinilo y rodapiés",
      slug: "cocinas-suelos-y-rodapies",
      descripcion: "Montaje de muebles de cocina y colocación de suelo de vinilo con su rodapié.",
    },
  ],
  // Obras: agrupadas por lo que se ve en las fotos de su ficha; sin pueblo ni año (no constan).
  trabajos: [
    {
      titulo: "Armario de correderas en madera",
      slug: "armario-correderas-madera",
      servicio: "armarios-y-vestidores",
      descripcion: "Armario empotrado de pared a pared con puertas correderas de madera y perfiles dorados.",
      imagenes: [f("armario-correderas-madera.jpg", "Armario empotrado de puertas correderas de madera")],
    },
    {
      titulo: "Pared de madera con puerta oculta",
      slug: "pared-madera-puerta-oculta",
      servicio: "puertas-ocultas-y-paneles",
      descripcion: "Revestimiento de madera de suelo a techo con la puerta enrasada en el panel y bisagras ocultas.",
      imagenes: [
        f("panel-puerta-oculta.jpg", "Pared revestida de madera de suelo a techo"),
        f("puerta-enrasada-panel.jpg", "Puerta de madera enrasada en la pared"),
        f("bisagra-oculta.jpg", "Bisagra oculta en el canto de la puerta"),
        f("panel-detalle-montaje.jpg", "Detalle del panel durante el montaje"),
      ],
    },
    {
      titulo: "Vestidor blanco",
      slug: "vestidor-blanco",
      servicio: "armarios-y-vestidores",
      descripcion: "Vestidor con armarios blancos hasta el techo a los dos lados y al fondo.",
      imagenes: [f("vestidor-blanco.jpg", "Vestidor blanco con armarios hasta el techo")],
    },
    {
      titulo: "Puertas y armarios en roble",
      slug: "puertas-y-armarios-roble",
      servicio: "puertas-de-interior",
      descripcion: "Puertas de interior y armarios de pasillo en roble, a juego en toda la casa.",
      imagenes: [
        f("pasillo-armario-roble.jpg", "Pasillo con armario de roble y puertas a juego"),
        f("armario-roble-pasillo.jpg", "Armario de roble en el pasillo"),
        f("armario-roble-espejo.jpg", "Armario de roble con puerta de espejo"),
        f("puerta-roble-entrada.jpg", "Puerta de roble en la entrada"),
      ],
    },
    {
      titulo: "Puertas lacadas en blanco",
      slug: "puertas-lacadas-blanco",
      servicio: "puertas-de-interior",
      descripcion: "Cambio de las puertas de interior por puertas lacadas en blanco con rayas horizontales.",
      imagenes: [
        f("puertas-blancas-pasillo.jpg", "Pasillo con puertas lacadas en blanco"),
        f("puerta-blanca-lacada.jpg", "Puerta lacada en blanco"),
        f("puerta-blanca-entrada.jpg", "Puerta blanca junto a la entrada"),
      ],
    },
    {
      titulo: "Armarios blancos de dormitorio",
      slug: "armarios-blancos-dormitorio",
      servicio: "armarios-y-vestidores",
      descripcion: "Armarios empotrados blancos con puertas correderas y abatibles.",
      imagenes: [
        f("armarios-blancos-dormitorio.jpg", "Armarios blancos de dormitorio hasta el techo"),
        f("armario-empotrado-blanco.jpg", "Armario empotrado blanco de puertas correderas"),
        f("armario-correderas-blanco.jpg", "Armario blanco de puertas correderas con perfil de aluminio"),
      ],
    },
    {
      titulo: "Silla tallada con asiento de cuerda",
      slug: "silla-tallada-asiento-cuerda",
      servicio: "sillas-y-asientos-de-cuerda",
      descripcion: "Silla de madera con respaldo tallado y balaustres torneados, con el asiento de cuerda tejido de nuevo.",
      imagenes: [c("silla-tallada-cuerda.jpg", "Silla de madera tallada con el asiento de cuerda nuevo")],
    },
    {
      titulo: "Silla de haya con asiento de cuerda",
      slug: "silla-haya-asiento-cuerda",
      servicio: "sillas-y-asientos-de-cuerda",
      descripcion: "Silla de haya en crudo con el asiento de cuerda a medio tejer.",
      imagenes: [c("silla-haya-cuerda.jpg", "Silla de haya con asiento de cuerda tejido")],
    },
    {
      titulo: "Peonzas torneadas",
      slug: "peonzas-torneadas",
      servicio: "torneado-y-piezas-a-mano",
      descripcion: "Peonzas torneadas a mano en maderas distintas.",
      imagenes: [
        c("peonzas-torneadas.jpg", "Seis peonzas de madera torneadas"),
        c("peonzas-en-la-mano.jpg", "Dos peonzas recién torneadas en la mano"),
      ],
    },
  ],
  valoracion: { media: 5, total: 4 },
  resenas: [
    {
      autor: "Patricia I.",
      texto: "Fenomenal, muy rápido con presupuesto, medidas y fecha de montaje. ¡Hicimos un armario empotrado y repetiremos! No dudéis en contar con él",
      puntuacion: 5,
      fuente: "google",
    },
    {
      autor: "Carla F.",
      texto: "Me han montado la cocina de mi casa, el suelo en vinilo y el rodapié. Grandes profesionales, te asesoran en todo momento, muy agradables y buen presupuesto",
      puntuacion: 5,
      fuente: "google",
    },
    {
      autor: "Conchi F.",
      texto:
        "Grandes profesionales. Me han cambiado todas las puertas de interior más todos los armarios de la casa y no puedo estar más satisfecha con el resultado. La calidad del trabajo es excepcional. Gran atención y cuidado de cada detalle. Otro punto a tener en cuenta es la limpieza y el orden durante y después de la instalación. Recomiendo 100% este equipo de profesionales a cualquiera que necesite servicios de carpintería de alta calidad.",
      puntuacion: 5,
      fuente: "google",
    },
    {
      autor: "Roberto",
      texto: "Excelente instalación y ajustes perfectos en puertas y armarios. Trabajo profesional, muy recomendable.",
      puntuacion: 5,
      fuente: "google",
    },
  ],
  empresa: {
    historia: [],
    imagenes: [
      c("compas-de-carpintero.jpg", "Compás de carpintero antiguo de madera"),
      c("hachas-mangos.jpg", "Tres hachas con mangos de madera"),
    ],
    equipo: [],
  },
  imagenesHero: [c("banco-soporte-tallando.jpg", "Pieza de madera a medio tallar sobre el banco, con virutas y un martillo")],
  galeria: [
    { ...c("banco-soporte-piedra.jpg", "Soporte de madera para piedra de afilar sobre el banco"), titulo: "Soporte para piedra de afilar" },
    { ...c("maza-de-tallista.jpg", "Maza de tallista con mango de madera"), titulo: "Maza de tallista" },
    { ...c("martillo-mango-nuevo.jpg", "Martillo con mango de madera"), titulo: "Martillo con mango nuevo" },
    { ...c("hachuela-mango.jpg", "Hachuela con mango de madera veteada"), titulo: "Hachuela" },
    { ...c("hacha-mango-tallado.jpg", "Hacha con mango de madera tallado a mano"), titulo: "Mango tallado a mano" },
    { ...c("tablero-mesa.jpg", "Tablero de madera de una mesa"), titulo: "Tablero de mesa" },
  ],
  seo: {
    titulo: "JSG Carpintero · Carpintería en Fuenlabrada",
    descripcion: "Puertas de interior, armarios empotrados y vestidores en Fuenlabrada. Instalación limpia y ajustes perfectos. Llama o escribe por WhatsApp.",
    url: "https://web-jsg-carpintero.vercel.app",
  },
  analitica: { vercel: true },
});
