import { Reveal } from "@/components/Reveal";
import { journey, press } from "@/lib/content";

const pressById = Object.fromEntries(press.map((p) => [p.id, p]));

const cards: { title: string; text: string; src: string[]; kind: string }[] = [
  {
    title: "No es un caso aislado, según los colectivos",
    text: "El Grup d’Habitatge de Sants y el colectivo sanitario Capçalera afirman haber contabilizado 36 casos más de menores en unidades de paliativos de cinco hospitales del área metropolitana de Barcelona con problemas de vivienda.",
    src: ["linia"],
    kind: "Colectivos",
  },
  {
    title: "Un expediente que pasa de mano en mano",
    text: "Según EL3, el gobierno municipal de Barcelona considera que no tiene competencias ni vinculación suficiente con el caso. El Ayuntamiento de Badalona indica que legalmente no puede prolongar el alojamiento ni adjudicar una vivienda definitiva, y que el traspaso del expediente estaba en trámite.",
    src: ["directa", "elx3"],
    kind: "Administraciones",
  },
  {
    title: "Un domicilio estable, condición de los cuidados",
    text: "La neuropediatra que coordina el equipo médico de Omar explica que los estándares de cuidados de su enfermedad no pueden cumplirse sin un domicilio estable: conservar la medicación refrigerada, usar ventilación por la noche y hacer fisioterapia a diario.",
    src: ["directa", "linia"],
    kind: "Equipo médico",
  },
];

export function Context() {
  return (
    <section
      id="contexto"
      aria-labelledby="context-title"
      className="on-light relative bg-sand text-ink"
    >
      <div className="mx-auto max-w-[110rem] px-5 py-28 sm:px-10 md:py-44">
        <Reveal>
          <p className="eyebrow text-ink/60">El contexto</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 id="context-title" className="display mt-6 max-w-[18ch] text-[clamp(2.4rem,6.4vw,6rem)]">
            Un problema que va más allá de un caso.
          </h2>
        </Reveal>

        {/* Recorrido */}
        <Reveal delay={150}>
          <div className="mt-20">
            <p className="eyebrow text-ink/60">El recorrido, según la prensa</p>
            <ol className="mt-8 grid gap-0 md:grid-cols-5">
              {journey.map((j, i) => (
                <li key={i} className="relative border-t border-ink/30 pb-8 pt-6 md:pr-6">
                  <span
                    aria-hidden
                    className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-ink"
                  />
                  <span className="eyebrow !text-[0.62rem] text-ink/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="display mt-2 text-xl !font-normal leading-tight">{j.place}</p>
                  <p className="mt-1 font-sans text-sm text-ink/70">{j.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-14 md:grid-cols-3 md:gap-8">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <article className="border-t border-ink/30 pt-6">
                <p className="display text-5xl !font-normal text-clay" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="eyebrow mt-6 !text-[0.66rem] text-ink/55">{c.kind}</p>
                <h3 className="display mt-2 text-[1.7rem] !font-normal leading-tight">{c.title}</h3>
                <p className="mt-4 font-sans text-[0.98rem] leading-relaxed text-ink/80">
                  {c.text}
                </p>
                <p className="mt-4 font-sans text-[0.8rem] text-ink/60">
                  Fuentes:{" "}
                  {c.src.map((id, k) => (
                    <span key={id}>
                      {k > 0 && ", "}
                      <a
                        href={pressById[id].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-u"
                      >
                        {pressById[id].outlet.split(" (")[0]}
                        <span className="sr-only"> (se abre en una pestaña nueva)</span>
                      </a>
                    </span>
                  ))}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
