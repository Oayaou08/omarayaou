/**
 * Configuración central del sitio.
 * Todo lo que NO esté verificado o autorizado se deja en `null`: la interfaz lo oculta sola.
 */
export const site = {
  name: "OMAR",
  fullName: "Omar Ayaou Ouahdane",
  tagline: "Lo colectivo lo cambia todo. Acción, resistencia y solidaridad en defensa de los derechos y la justicia social.",
  description:
    "Omar Ayaou Ouahdane tiene 18 años y defiende el derecho a una vivienda digna junto a movimientos sociales. Su recorrido, con hechos documentados, testimonios y prensa verificada.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "es_ES",
  /** Última vez que se comprobaron fuentes y enlaces. */
  verifiedOn: { iso: "2026-12-19", label: "19 de diciembre de 2026" },
  share: {
    label: "COMPARTIR ESTA HISTORIA",
    title: "OMAR — Lo colectivo lo cambia todo",
    text: "Omar Ayaou Ouahdane reclama el acceso a una vivienda y defiende el derecho a una vivienda digna. Lo colectivo lo cambia todo.",
  },
  /**
   * Contacto. Déjalo en null hasta tener los datos y la autorización para publicarlos.
   * Ejemplo: { email: "contacto@dominio.tld", note: "Prensa y colaboraciones" }
   */
  contact: null as null | { email?: string; phone?: string; note?: string },
  copyright: { year: 2026, holder: "OMAR" },
};
