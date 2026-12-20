/**
 * Contenido editorial. Todo lo que aparece aquí procede de las fuentes de `press`
 * (comprobadas el 19-12-2026). No añadir datos sin fuente.
 */

export type PressItem = {
  id: string;
  outlet: string;
  title: string;
  /** Idioma original del titular. */
  lang: "ca" | "es";
  date: string; // ISO
  dateLabel: string;
  byline?: string;
  description: string;
  url: string;
};

export const press: PressItem[] = [
  {
    id: "elx3",
    outlet: "EL3 (Sants 3 Ràdio)",
    title:
      "El poblesequí Omar Ayaou i la seva família reclamen una solució habitacional un any després del seu desnonament",
    lang: "ca",
    date: "2026-12-01",
    dateLabel: "1 de diciembre de 2026",
    description:
      "Entrevista y crónica un año después del desahucio: el alojamiento provisional, las barreras de accesibilidad, el mercado de alquiler y el paso por el pleno del distrito de Sants-Montjuïc.",
    url: "https://www.el3.cat/noticia/161327/el-poblesequi-omar-ayaou-i-la-seva-familia-reclamen-una-solucio-habitacional-un-any-despre",
  },
  {
    id: "linia",
    outlet: "Línia (ACN)",
    title:
      "La situació “precària i extrema” de la família de l’Omar, desnonada a Badalona i amb dos fills malalts",
    lang: "ca",
    date: "2026-10-22",
    byline: "ACN",
    dateLabel: "22 de octubre de 2026",
    description:
      "Rueda de prensa en el Parlament con Comuns, CUP y sindicatos de vivienda, y respuestas del Govern y del Ayuntamiento de Badalona.",
    url: "https://liniaxarxa.cat/noticies/la-situacio-precaria-i-extrema-de-la-familia-de-lomar-desnonada-a-badalona-i-amb-dos-fills-malalts/",
  },
  {
    id: "tarragona",
    outlet: "Diari de Tarragona (ACN)",
    title:
      "De Badalona a Tarragona, el periplo de una familia desahuciada con dos hijos enfermos que busca hogar",
    lang: "es",
    date: "2026-10-22",
    byline: "Jordi Cabré, ACN",
    dateLabel: "22 de octubre de 2026",
    description:
      "El recorrido de la familia por distintos alojamientos temporales desde el desahucio, con las versiones del Govern y del Ayuntamiento de Badalona.",
    url: "https://www.diaridetarragona.com/catalunya/273746/badalona-tarragona-periplo-familia-desahuciada-dos-hijos-enfermos-busca-hogar.html",
  },
  {
    id: "lafutura",
    outlet: "La Futura",
    title:
      "Un joven con dos enfermedades graves y su familia expulsados de Badalona por los Servicios Sociales de Xavier Garcia Albiol tras ser desahuciados",
    lang: "es",
    date: "2026-10-22",
    byline: "Redacción La Futura",
    dateLabel: "22 de octubre de 2026",
    description:
      "Cronología del caso y de la iniciativa de Barcelona en Comú ante el pleno del distrito de Sants-Montjuïc.",
    url: "https://lafutura.info/un-joven-con-dos-enfermedades-graves-y-su-familia-expulsados-de-badalona-por-los-servicios-sociales-de-xavier-garcia-albiol-tras-ser-desahuciados/",
  },
  {
    id: "nacio",
    outlet: "Nació Digital",
    title:
      "El síndic analitza els ajuts per l'habitatge per a les famílies que conviuen amb malalties greus",
    lang: "ca",
    date: "2026-04-29",
    dateLabel: "29 de abril de 2026",
    byline: "Redacció",
    description:
      "El Síndic de Greuges abre una actuación de oficio sobre vivienda y menores con enfermedades graves; este caso es uno de los que la motivan.",
    url: "https://naciodigital.cat/societat/el-sindic-analitza-els-ajuts-per-lhabitatge-per-a-les-families-que-conviuen-amb-malalties-greus.html",
  },
  {
    id: "directa",
    outlet: "directa.cat",
    title:
      "Sis mesos des del desnonament a Badalona i una malaltia que ha empitjorat més que en anys",
    lang: "ca",
    date: "2026-04-24",
    dateLabel: "24 de abril de 2026",
    byline: "Meritxell Rigol",
    description:
      "Reportaje a fondo sobre los seis primeros meses: el desahucio, la actuación de los servicios sociales y el testimonio del equipo médico del Vall d’Hebron.",
    url: "https://directa.cat/sis-mesos-desnonats-de-badalona-i-una-malaltia-que-ha-empitjorat-mes-que-en-anys/",
  },
];

export type ClaimKind = "hecho" | "testimonio" | "version" | "institucional";

export const claimKinds: Record<ClaimKind, { label: string; note: string }> = {
  hecho: { label: "Hecho documentado", note: "Recogido por la prensa como dato verificable." },
  testimonio: { label: "Testimonio", note: "Relato de Omar o de su entorno." },
  version: { label: "Versión de la administración", note: "Posición de un ayuntamiento o gobierno." },
  institucional: { label: "Posición institucional", note: "Declaración de un organismo, equipo médico o colectivo." },
};

export type Claim = { kind: ClaimKind; text: string; sources: string[] };

export type StoryBlock = {
  id: string;
  dateLabel: string;
  dateISO?: string;
  title: string;
  claims: Claim[];
  photo?: "story-1" | "story-2";
};

export const story: StoryBlock[] = [
  {
    id: "antes",
    dateLabel: "Hasta 2025",
    title: "Antes de perder la casa",
    claims: [
      {
        kind: "institucional",
        text: "El equipo del Hospital Universitari Vall d’Hebron atiende a Omar desde que tenía tres años, según la neuropediatra que coordina su seguimiento.",
        sources: ["directa"],
      },
      {
        kind: "version",
        text: "Fuentes municipales de Badalona indican que sus servicios sociales hacen seguimiento de la familia desde 2016.",
        sources: ["linia"],
      },
      {
        kind: "testimonio",
        text: "La familia sostiene que, cuando se comunicó el riesgo de desahucio en junio de 2025, no recibió asesoramiento sobre cómo intervenir en el procedimiento ni sobre el informe de vulnerabilidad.",
        sources: ["directa", "lafutura"],
      },
      {
        kind: "version",
        text: "Fuentes municipales señalan que en septiembre de 2025 la mesa de emergencia emitió un informe favorable para incluir a la familia en la lista de espera de vivienda.",
        sources: ["directa"],
      },
    ],
  },
  {
    id: "desahucio",
    dateLabel: "5 nov 2025",
    dateISO: "2025-11-05",
    title: "El desahucio",
    claims: [
      {
        kind: "hecho",
        text: "La familia, formada por cinco personas, fue desahuciada de su vivienda en Badalona el 5 de noviembre de 2025.",
        sources: ["linia", "lafutura"],
      },
      {
        kind: "testimonio",
        text: "Omar explica que los servicios sociales de Badalona los derivaron una noche al Centro de Urgencias y Emergencias Sociales de Barcelona (CUESB) y que al día siguiente tuvieron que buscar por su cuenta dónde dormir.",
        sources: ["linia", "tarragona"],
      },
      {
        kind: "version",
        text: "El Ayuntamiento de Badalona sostiene que la familia indicó después que no necesitaba recurso habitacional y que se marchaba a Mataró. La familia responde que se desplazó porque en Badalona no tenía ninguna opción de alojamiento.",
        sources: ["directa"],
      },
    ],
  },
  {
    id: "itinerancia",
    dateLabel: "Nov 2025 – mayo 2026",
    title: "Meses de alojamientos provisionales",
    photo: "story-1",
    claims: [
      {
        kind: "testimonio",
        text: "Durante unos dos meses, la familia pasó por El Masnou, Mataró y Tarragona: compartió pisos y habitaciones y llegó a dormir en un coche.",
        sources: ["linia", "tarragona"],
      },
      {
        kind: "hecho",
        text: "En abril de 2026 la familia llevaba dos meses empadronada en Barcelona. Los servicios sociales del distrito de Sants habían pedido a Badalona el traspaso del expediente, que el consistorio badalonés decía estar tramitando.",
        sources: ["directa"],
      },
    ],
  },
  {
    id: "sindic",
    dateLabel: "29 abr 2026",
    dateISO: "2026-04-29",
    title: "El Síndic de Greuges abre una actuación de oficio",
    claims: [
      {
        kind: "hecho",
        text: "El Síndic abre una actuación de oficio para analizar si las ayudas de vivienda responden a las necesidades de familias con menores y jóvenes con enfermedades graves. Uno de los casos que la motivan es el de este joven.",
        sources: ["nacio"],
      },
      {
        kind: "institucional",
        text: "Según el Síndic, la falta de un alojamiento estable compromete el seguimiento de los tratamientos médicos y ha provocado un empeoramiento de su salud, con posibles consecuencias irreversibles.",
        sources: ["nacio"],
      },
    ],
  },
  {
    id: "hostal",
    dateLabel: "18 may 2026",
    dateISO: "2026-05-18",
    title: "Un hostal en Barcelona, prorrogado mes a mes",
    claims: [
      {
        kind: "hecho",
        text: "El 18 de mayo de 2026 la familia fue derivada a un hostal de Barcelona, donde cada mes debía pedir a los servicios sociales una prórroga de la estancia.",
        sources: ["linia", "tarragona"],
      },
      {
        kind: "testimonio",
        text: "Omar lo describe como el mejor lugar en el que habían vivido en esos meses, aunque fuera una habitación con literas.",
        sources: ["linia"],
      },
    ],
  },
  {
    id: "parlament",
    dateLabel: "22 oct 2026",
    dateISO: "2026-10-22",
    title: "La historia llega al Parlament",
    photo: "story-2",
    claims: [
      {
        kind: "hecho",
        text: "En una rueda de prensa en el Parlament de Catalunya, los grupos de Comuns y la CUP y sindicatos de vivienda piden a la Generalitat una solución residencial estable y urgente para la familia.",
        sources: ["linia", "tarragona"],
      },
      {
        kind: "testimonio",
        text: "Omar explica que los servicios sociales les comunicaron que debían dejar el hostal el 30 de octubre, y luego que la salida podía adelantarse al día 26 por haber superado el importe máximo previsto.",
        sources: ["linia"],
      },
      {
        kind: "version",
        text: "Fuentes del Govern aseguran que se ha encontrado una solución habitacional temporal, inicialmente de dos meses, y que se trabaja de forma coordinada en una alternativa estable.",
        sources: ["linia", "tarragona"],
      },
      {
        kind: "version",
        text: "El Ayuntamiento de Badalona indica que solicitó un piso hasta en tres ocasiones a través de la mesa de emergencia, sin que llegara a adjudicarse, y que legalmente no puede prolongar más este recurso de alojamiento.",
        sources: ["linia", "tarragona"],
      },
    ],
  },
  {
    id: "un-ano-despues",
    dateLabel: "27 oct – 1 dic 2026",
    title: "Un año después",
    claims: [
      {
        kind: "hecho",
        text: "El caso llega al pleno del distrito de Sants-Montjuïc a través de dos iniciativas de Barcelona en Comú, que reclaman una respuesta coordinada y una solución residencial estable. Ambas fueron rechazadas por el gobierno municipal.",
        sources: ["elx3"],
      },
      {
        kind: "testimonio",
        text: "Omar explica que, pese a disponer de ingresos para pagar un alquiler, las exigencias de nóminas y el racismo inmobiliario les cierran el mercado privado. También que mantiene su formación y cursa un ciclo formativo de grado superior.",
        sources: ["elx3"],
      },
      {
        kind: "testimonio",
        text: "Según su relato a EL3, a 1 de diciembre de 2026 la familia seguía en un alojamiento provisional, con ascensores averiados que dificultan salir y acudir a las visitas médicas.",
        sources: ["elx3"],
      },
    ],
  },
];

export const journey = [
  { place: "Badalona", note: "Desahucio · 5 nov 2025" },
  { place: "Barcelona", note: "Una noche en el CUESB" },
  { place: "El Masnou · Mataró · Tarragona", note: "Alojamientos temporales" },
  { place: "Barcelona", note: "Hostal · desde el 18 may 2026" },
  { place: "Barcelona", note: "Alojamiento provisional · desde el 26 oct 2026" },
];

export const quotes = {
  house: {
    original: "Volem una casa on viure",
    es: "Queremos una casa donde vivir",
    who: "Omar",
    source: "elx3",
  },
  breathe: {
    original: "Només volem respirar",
    es: "Solo queremos respirar",
    who: "Omar",
    source: "directa",
  },
};

export const nav = [
  { href: "#introduccion", label: "Introducción" },
  { href: "#historia", label: "La historia" },
  { href: "#contexto", label: "El contexto" },
  { href: "#prensa", label: "Prensa" },
  { href: "#mensaje", label: "El mensaje" },
  { href: "#compartir", label: "Compartir" },
];
