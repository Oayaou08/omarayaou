/**
 * Mapa de imágenes de la web.
 *
 * - `src: null`  → se muestra un marcador claramente identificado.
 * - Para activar una imagen: copia el archivo a /public/img/... y escribe su ruta en `src`
 *   (por ejemplo "/img/omar/hero.jpg"). Rellena también `credit` si la licencia lo exige.
 *
 * Regla del proyecto: las fotos de Omar son SOLO fotos reales aportadas por él/su entorno.
 * Las imágenes de stock (Pixabay) nunca se presentan como fotos suyas.
 */
export type ImageSlot = {
  kind: "omar" | "stock";
  alt: string;
  src: string | null;
  /** object-position, p. ej. "50% 30%" */
  focus?: string;
  /** Autoría y licencia (obligatorio documentarlo para stock). */
  credit?: string;
  /** Qué debe ir aquí (se muestra en el marcador). */
  hint: string;
};

const slots = {
  hero: {
    kind: "omar",
    alt: "Retrato de Omar con una camiseta del Grup d'Habitatge de Sants",
    src: "/img/omar/retrato.jpg",
    focus: "44% 30%",
    hint: "Retrato horizontal o vertical de Omar, alta resolución (mín. 2400 px de ancho).",
  },
  "intro-omar": {
    kind: "omar",
    alt: "Omar hablando ante un micrófono en una sala del Parlament de Catalunya",
    src: "/img/omar/parlament.jpg",
    focus: "57% 20%",
    hint: "Retrato vertical de Omar, distinto al de portada.",
  },
  "intro-context": {
    kind: "stock",
    alt: "Bombilla de filamento encendida con una luz cálida",
    src: "/img/stock/bombilla-pixabay.jpg",
    focus: "58% 50%",
    credit: "Bombilla de filamento: Pixabay",
    hint: "Pixabay · luz cálida, tonos de hogar.",
  },
  "story-1": {
    kind: "omar",
    alt: "Omar en un momento de su vida cotidiana",
    src: null,
    hint: "Foto real de Omar (cotidiana o de un acto público).",
  },
  "story-2": {
    kind: "omar",
    alt: "Omar interviniendo ante un micrófono en el Parlament de Catalunya",
    src: "/img/omar/parlament.jpg",
    focus: "54% 12%",
    hint: "Foto real de Omar (por ejemplo, rueda de prensa o acto con vecinos), con permiso de su autor.",
  },
  "ctx-1": {
    kind: "stock",
    alt: "Calle de una ciudad al amanecer",
    src: null,
    hint: "Pixabay · paisaje urbano al amanecer, sin personas identificables.",
  },
  "ctx-2": {
    kind: "stock",
    alt: "Camino entre edificios con luz suave",
    src: null,
    hint: "Pixabay · camino o calle vacía con luz suave.",
  },
  "ctx-3": {
    kind: "stock",
    alt: "Manos de varias personas unidas",
    src: null,
    hint: "Pixabay · manos unidas o silueta humana (sin rostros reconocibles).",
  },
  message: {
    kind: "omar",
    alt: "Omar interviniendo con un micrófono en un acto público",
    src: "/img/omar/acto-publico.jpg",
    focus: "50% 30%",
    hint: "Foto real de Omar interviniendo en un acto.",
  },
  statement: {
    kind: "omar",
    alt: "Omar, mirada al frente",
    src: null,
    focus: "50% 30%",
    hint: "Retrato de impacto de Omar, composición con espacio negativo.",
  },
  closing: {
    kind: "omar",
    alt: "Omar en el cierre de la historia",
    src: null,
    focus: "50% 35%",
    hint: "Foto de cierre de Omar, tono esperanzador.",
  },
} satisfies Record<string, ImageSlot>;

export type SlotId = keyof typeof slots;

/** Tipado explícito: todos los campos opcionales (credit, focus) disponibles en cada slot. */
export const images: Record<SlotId, ImageSlot> = slots;
