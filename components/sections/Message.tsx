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
            <p className="eyebrow text-clay">El mensaje</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 id="message-title" className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
              Respirar es tener un lugar al que volver.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <figure className="mt-14 max-w-sm">
              <div className="relative aspect-[3/2] overflow-hidden bg-coal">
                <Photo slot="message" sizes="(min-width: 768px) 24rem, 90vw" />
              </div>
              <figcaption className="mt-3 font-sans text-xs text-bone/55">
                Omar, interviniendo en un acto público.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="space-y-8 md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="prose-editorial text-bone/90">
              Con una dirección estable se puede dormir, estudiar, hacer fisioterapia, guardar una
              medicación en la nevera. Lo demás —los plazos, las competencias, los expedientes— son
              formas de organizar una respuesta que, para quien espera, no admite demasiada espera.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="prose-editorial text-bone/90">
              Omar no está solo en esta búsqueda. Ha agradecido públicamente el acompañamiento del
              Grup d’Habitatge de Sants, la empatía de su profesorado y el trato recibido en su
              barrio. La esperanza de esta historia está en esos gestos concretos y en que haya
              quien la escuche hasta el final.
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
