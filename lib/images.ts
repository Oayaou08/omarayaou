/**
 * Mapa de imágenes de la web.
 *
 * - `src: null`  → se muestra un marcador claramente identificado (ahora ninguna imagen lo usa).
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
    alt: "Omar sentado en una plaza, con una camiseta negra del Grup d'Habitatge de Sants con el lema «Stop desnonaments»",
    src: "/img/omar/retrato-calle.jpg",
    focus: "54% 22%",
    hint: "Retrato de Omar, alta resolución.",
  },
  "intro-omar": {
    kind: "omar",
    alt: "Retrato de Omar con una camiseta del Grup d'Habitatge de Sants",
    src: "/img/omar/retrato.jpg",
    focus: "46% 30%",
    hint: "Retrato de Omar.",
  },
  "intro-context": {
    kind: "stock",
    alt: "Bombilla de filamento encendida con una luz cálida",
    src: "/img/stock/bombilla-pixabay.jpg",
    focus: "58% 50%",
    credit: "Bombilla de filamento: Pixabay",
    hint: "Pixabay · luz cálida.",
  },
  "story-2": {
    kind: "omar",
    alt: "Omar interviniendo ante un micrófono en el Parlament de Catalunya",
    src: "/img/omar/parlament.jpg",
    focus: "54% 30%",
    hint: "Omar en el Parlament.",
  },
  message: {
    kind: "omar",
    alt: "Omar interviniendo con un micrófono en un acto público",
    src: "/img/omar/acto-publico.jpg",
    focus: "50% 30%",
    hint: "Omar en un acto público.",
  },
  statement: {
    kind: "stock",
    alt: "Larga escalera de piedra con barandilla, iluminada por una farola al fondo",
    src: "/img/stock/escaleras-pixabay.jpg",
    focus: "50% 14%",
    credit: "Escalera nocturna: desertrose7, Pixabay",
    hint: "Pixabay · escalera nocturna.",
  },
  closing: {
    kind: "stock",
    alt: "Pasarela de madera y acero al amanecer, con una persona caminando a contraluz",
    src: "/img/stock/amanecer-pasarela-pixabay.jpg",
    focus: "70% 62%",
    credit: "Pasarela al amanecer: paco111, Pixabay",
    hint: "Pixabay · pasarela al amanecer.",
  },
} satisfies Record<string, ImageSlot>;

export type SlotId = keyof typeof slots;

/** Tipado explícito: todos los campos opcionales (credit, focus) disponibles en cada slot. */
export const images: Record<SlotId, ImageSlot> = slots;
