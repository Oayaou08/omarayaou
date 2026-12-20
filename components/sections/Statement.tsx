import { Photo } from "@/components/Photo";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { press, quotes } from "@/lib/content";

const src = press.find((p) => p.id === quotes.house.source)!;

export function Statement() {
  return (
    <section
      id="escuchar"
      aria-labelledby="statement-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-20">
        <Parallax speed={0.16} className="absolute inset-x-0 -bottom-[14%] -top-[14%]">
          <Photo slot="statement" sizes="100vw" />
        </Parallax>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55" />
      {/* Transición cinematográfica hacia la sección siguiente (más clara) */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-[5] h-[14vh] bg-gradient-to-t from-bone to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-[5] h-[10vh] bg-gradient-to-b from-sand to-transparent"
      />

      <div className="mx-auto w-full max-w-[110rem] px-5 pb-44 pt-40 sm:px-10">
        <Reveal>
          <h2
            id="statement-title"
            className="display-caps max-w-[15ch] text-[clamp(2.8rem,10.5vw,10rem)] leading-[0.94]"
          >
            Una vivienda digna es un derecho.
          </h2>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-14 max-w-[52ch] border-l border-bone/40 pl-6">
            <p className="font-sans text-lg leading-relaxed text-bone/90">
              Omar reclama el acceso a una vivienda y defiende el derecho a una vivienda digna. Lo dice así:
            </p>
            <blockquote className="display mt-4 text-[clamp(1.6rem,3.4vw,2.8rem)] leading-tight">
              <p lang="ca">«{quotes.house.original}»</p>
              <p className="mt-2 font-sans text-base text-bone/70" lang="es">
                {quotes.house.es}.
              </p>
              <footer className="mt-4 font-sans text-sm text-bone/70">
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
              </footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
