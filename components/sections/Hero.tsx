import { Photo } from "@/components/Photo";
import { Parallax } from "@/components/Parallax";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 -z-20 slow-zoom">
        <Parallax speed={0.14} className="absolute inset-x-0 -bottom-[12%] -top-[12%]">
          <div className="absolute inset-0">
            <Photo slot="hero" priority sizes="100vw" />
          </div>
        </Parallax>
      </div>
      {/* Superposición oscura sutil para garantizar la legibilidad */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/35 to-ink/55"
      />

      <div className="mx-auto w-full max-w-[110rem] px-5 pb-12 pt-32 sm:px-10 sm:pb-16">
        <p
          className="eyebrow rise mb-6 text-bone/80"
          style={{ ["--d" as string]: "150ms" }}
        >
          {site.fullName}
        </p>
        <h1
          id="hero-title"
          className="display-caps rise -ml-[0.03em] max-w-[13ch] text-[clamp(3.1rem,11.4vw,11.5rem)] !font-normal leading-[0.9]"
          style={{ ["--d" as string]: "250ms" }}
        >
          Lo colectivo lo cambia todo.
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p
            className="rise max-w-[34ch] font-sans text-[clamp(1.05rem,1.6vw,1.4rem)] leading-snug text-bone/90"
            style={{ ["--d" as string]: "600ms" }}
          >
            Acción, resistencia y solidaridad en defensa de los derechos y la justicia social.
          </p>

          <div className="rise" style={{ ["--d" as string]: "950ms" }}>
            <a href="#introduccion" className="btn btn-bone">
              <span className="btn-label">CONOCE A OMAR</span>
              <span className="btn-arrow" aria-hidden>
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
