import { Photo } from "@/components/Photo";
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
            <p className="eyebrow text-stone">Quién es Omar</p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              id="intro-title"
              className="display-caps mt-6 text-[clamp(2.4rem,6.4vw,6.2rem)]"
            >
              Un joven que ha decidido participar.
            </h2>
          </Reveal>

          <div className="mt-14 space-y-6 md:ml-[8%]">
            <Reveal delay={150}>
              <p className="prose-editorial">
                {site.fullName} tiene 18 años, ha vivido toda su vida en Cataluña y estudia un ciclo
                formativo de grado superior. Desde noviembre de 2025 ha convertido una experiencia
                propia, el desahucio de su familia, en una causa pública: el acceso a una vivienda y
                el derecho a una vivienda digna.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p className="prose-editorial">
                Lo ha defendido con su propia voz ante los medios y en una rueda de prensa en el
                Parlament de Catalunya, junto a colectivos como el Grup d’Habitatge de Sants. Su
                caso también ha llegado al Síndic de Greuges y a un pleno de distrito de Barcelona.
                Esta página recoge su recorrido y lo que dice, con cada dato enlazado a su fuente.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative self-start md:col-span-5">
          <Reveal>
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-coal">
              <Photo slot="intro-omar" sizes="(min-width: 768px) 40vw, 90vw" />
            </div>
          </Reveal>
          <Reveal delay={200} className="absolute -bottom-12 -left-6 hidden w-[34%] md:block">
            <div className="relative aspect-[4/5] overflow-hidden border-[6px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] border-bone bg-coal">
              <Photo slot="intro-context" sizes="20vw" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
