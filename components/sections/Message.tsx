import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { press, quotes } from "@/lib/content";

const src = press.find((p) => p.id === quotes.breathe.source)!;

export function Message() {
  return (
    <section id="mensaje" aria-labelledby="message-title" className="relative bg-ink">
      <div className="mx-auto grid max-w-[110rem] gap-16 px-5 py-28 sm:px-10 md:grid-cols-12 md:py-44">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow text-clay">Lo que defiende</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 id="message-title" className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
              Un derecho se defiende en común.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <figure className="mt-14 max-w-[17.2rem]">
              <div className="relative aspect-[3/2] overflow-hidden bg-coal">
                <Photo slot="message" sizes="276px" />
              </div>
              <figcaption className="mt-3 font-sans text-xs text-bone/55">
                Omar, en un acto público.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="space-y-8 md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="prose-editorial text-bone/90">
              Para Omar, el acceso a una vivienda y el derecho a una vivienda digna no son un favor
              ni un trámite: son la base para estudiar, trabajar, participar y organizarse. Por eso
              no lo plantea como un asunto individual, sino como algo que se reclama y se gana
              entre muchos.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="prose-editorial text-bone/90">
              Lo hace acompañado de otras personas y colectivos. Ha agradecido públicamente el apoyo
              del Grup d’Habitatge de Sants, la empatía de su profesorado y el trato recibido en
              su barrio. Su recorrido como activista acaba de empezar, y empieza así: dando la cara
              y reclamando lo que corresponde.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <figure className="border-t border-bone/20 pt-10">
              <blockquote className="display text-[clamp(1.8rem,3.6vw,3rem)] leading-tight">
                <p lang="ca">«{quotes.breathe.original}»</p>
                <p className="mt-3 font-sans text-base text-bone/60" lang="es">
                  {quotes.breathe.es}.
                </p>
              </blockquote>
              <figcaption className="mt-5 font-sans text-sm text-bone/65">
                Omar, a{" "}
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u"
                >
                  {src.outlet.split(" (")[0]}
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
                , {src.dateLabel}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
