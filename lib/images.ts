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
    alt: "Retrato de Omar",
    src: null,
    focus: "50% 30%",
    hint: "Retrato horizontal o vertical de Omar, alta resolución (mín. 2400 px de ancho).",
  },
  "intro-omar": {
    kind: "omar",
    alt: "Omar, retrato",
    src: null,
    focus: "50% 25%",
    hint: "Retrato vertical de Omar, distinto al de portada.",
  },
  "intro-context": {
    kind: "stock",
    alt: "Luz entrando por una ventana en una habitación",
    src: null,
    hint: "Pixabay · luz entrando por una ventana, interior sobrio, tonos cálidos.",
  },
  "story-1": {
    kind: "omar",
    alt: "Omar en un momento de su vida cotidiana",
    src: null,
    hint: "Foto real de Omar (cotidiana o de un acto público).",
  },
  "story-2": {
    kind: "omar",
    alt: "Omar durante una intervención pública",
    src: null,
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
