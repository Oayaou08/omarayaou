import { Reveal } from "@/components/Reveal";
import { press } from "@/lib/content";
import { site } from "@/lib/site";

export function Press() {
  const items = [...press].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section
      id="prensa"
      aria-labelledby="press-title"
      className="on-light relative bg-bone text-ink"
    >
      <div className="mx-auto max-w-[110rem] px-5 py-28 sm:px-10 md:py-44">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-stone">Documentación y prensa</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 id="press-title" className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
                Lo publicado, para que lo consultes tú.
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p className="prose-editorial mt-8 text-ink/75">
                Seis publicaciones verificadas. Todos los titulares aparecen en su idioma original.
                Enlaces comprobados el {site.verifiedOn.label}. Los textos pertenecen a sus medios:
                esta página enlaza, no reproduce.
              </p>
            </Reveal>
          </div>

          <ul className="md:col-span-7">
            {items.map((p, i) => (
              <li key={p.id} className="border-t border-ink/20 last:border-b">
                <Reveal delay={i * 60}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-3 py-8 transition-colors duration-500 hover:bg-ink/[0.04] sm:grid-cols-[9rem_1fr] sm:gap-8 sm:px-3"
                  >
                    <div className="font-sans text-sm text-ink/65">
                      <time dateTime={p.date} className="block text-ink">
                        {p.dateLabel}
                      </time>
                      <span className="mt-1 block">{p.outlet}</span>
                      {p.byline && <span className="mt-1 block text-ink/50">{p.byline}</span>}
                    </div>
                    <div>
                      <h3
                        lang={p.lang}
                        className="display !font-normal text-[clamp(1.25rem,2vw,1.7rem)] leading-snug"
                      >
                        {p.title}
                      </h3>
                      <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-ink/70">
                        {p.description}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-2 font-sans text-[0.78rem] font-medium uppercase tracking-wider2">
                        Leer en {p.outlet.split(" (")[0]}
                        <span
                          aria-hidden
                          className="transition-transform duration-500 ease-cine group-hover:translate-x-1 group-hover:-translate-y-1"
                        >
                          ↗
                        </span>
                        <span className="sr-only">(se abre en una pestaña nueva)</span>
                      </p>
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
