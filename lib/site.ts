/**
 * Configuración central del sitio.
 * Todo lo que NO esté verificado o autorizado se deja en `null`: la interfaz lo oculta sola.
 */
export const site = {
  name: "OMAR",
  fullName: "Omar Ayaou Ouahdane",
  tagline: "Una historia humana. Una realidad que merece ser escuchada.",
  description:
    "La historia de Omar Ayaou Ouahdane, joven de Cataluña, tras el desahucio de su familia en noviembre de 2025. Hechos documentados, testimonios y prensa verificada.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "es_ES",
  /** Última vez que se comprobaron fuentes y enlaces. */
  verifiedOn: { iso: "2026-12-19", label: "19 de diciembre de 2026" },
  share: {
    label: "COMPARTIR ESTA HISTORIA",
    title: "OMAR — Una historia humana",
    text: "La historia de Omar Ayaou Ouahdane: una realidad que merece ser escuchada.",
  },
  /**
   * Contacto. Déjalo en null hasta tener los datos y la autorización para publicarlos.
   * Ejemplo: { email: "contacto@dominio.tld", note: "Prensa y colaboraciones" }
   */
  contact: null as null | { email?: string; phone?: string; note?: string },
  copyright: { year: 2026, holder: "OMAR" },
};
