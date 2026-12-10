// Demo de JSG Carpintero (Jesús, Fuenlabrada) sobre «Banco de trabajo» (carpinteria-madera-3).
// Datos de su ficha de Google (10-dic-2026). Jesús dio permiso para usar sus fotos y datos (ysst, 10-dic).
// PROVISIONALES (ver CLIENTE-REAL.md): nombreLegal, NIF (oculto), email (oculto), WhatsApp = móvil, calle (oculta).
import { defineSiteConfig } from "@andrei-leads/core";

export default defineSiteConfig({
  negocio: {
    nombre: "JSG Carpintero",
    nombreLegal: "JSG Carpintero", // PROVISIONAL: nombre fiscal real
    nif: "B00000000", // PROVISIONAL (oculto en el pie)
    sector: "Carpintería",
    descripcionCorta: "Carpintero en Fuenlabrada: cambio de puertas de interior y armarios a medida, con instalación limpia y ajustes perfectos.",
    tipoSchema: ["HomeAndConstructionBusiness"],
  },
  contacto: {
    telefono: "+34626174408",
    whatsapp: "+34626174408", // PROVISIONAL: confirmar que usa WhatsApp en este número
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
      descripcion: "Cambio de las puertas de paso de toda la casa, con instalación y ajuste de cada hoja.",
      incluye: ["Medición de cada hueco", "Instalación", "Ajuste de hojas y herrajes", "Limpieza al terminar"],
    },
    {
      titulo: "Armarios a medida",
      slug: "armarios-a-medida",
      descripcion: "Armarios empotrados hechos a la medida del hueco, con su interior y sus puertas.",
      incluye: ["Medición en casa", "Instalación", "Ajuste de puertas", "Limpieza al terminar"],
    },
  ],
  trabajos: [],
  valoracion: { media: 5, total: 2 },
  resenas: [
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
  seo: {
    titulo: "JSG Carpintero · Carpintería en Fuenlabrada",
    descripcion: "Puertas de interior y armarios a medida en Fuenlabrada. Instalación limpia y ajustes perfectos. Llama o escribe por WhatsApp.",
    url: "https://web-jsg-carpintero.vercel.app",
  },
  analitica: { vercel: true },
});
