import { Photo } from "@/components/Photo";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function Intro() {
  return (
    <section
      id="introduccion"
      aria-labelledby="intro-title"
      className="on-light relative bg-bone text-ink"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink to-transparent"
      />
      <div className="mx-auto grid max-w-[110rem] gap-16 px-5 py-28 sm:px-10 md:grid-cols-12 md:gap-10 md:py-44">
        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow text-stone">Introducción</p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              id="intro-title"
              className="display-caps mt-6 text-[clamp(2.4rem,6.4vw,6.2rem)]"
            >
              Detrás de cada historia hay una persona.
            </h2>
          </Reveal>

          <div className="mt-14 space-y-6 md:ml-[8%]">
            <Reveal delay={150}>
              <p className="prose-editorial">
                {site.fullName} ha vivido toda su vida en Cataluña, según explica él mismo en una
                entrevista con EL3. Estudia, acompaña a su familia en los trámites con los servicios
                sociales y, desde el desahucio de noviembre de 2025, ha hecho de la búsqueda de un
                hogar estable una petición pública.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p className="prose-editorial">
                Su caso ha llegado al Parlament de Catalunya, al Síndic de Greuges y a un pleno de
                distrito de Barcelona. Esta página reúne lo que se sabe de él con un criterio
                sencillo: cada dato lleva su fuente, y se distingue entre lo documentado, lo que
                cuenta él y lo que sostienen las administraciones.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <Reveal>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-coal">
              <Parallax speed={0.08} className="absolute inset-x-0 -bottom-[8%] -top-[8%]">
                <Photo slot="intro-omar" sizes="(min-width: 768px) 40vw, 90vw" />
              </Parallax>
            </div>
          </Reveal>
          <Reveal delay={200} className="absolute -bottom-10 -left-4 hidden w-[46%] md:block">
            <div className="relative aspect-[4/5] overflow-hidden border-[6px] border-bone bg-coal">
              <Photo slot="intro-context" sizes="20vw" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
