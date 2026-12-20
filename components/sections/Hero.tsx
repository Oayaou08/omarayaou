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
          <div className="absolute inset-0 -translate-y-[8%] md:-translate-y-[9%]">
            <Photo slot="hero" priority sizes="100vw" />
          </div>
        </Parallax>
      </div>
      {/* Superposición oscura sutil para garantizar la legibilidad */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/35 to-ink/55"
      />

      <div className="mx-auto w-full max-w-[110rem] px-5 pb-14 pt-40 sm:px-10 sm:pb-20">
        <h1
          id="hero-title"
          className="display rise -ml-[0.04em] text-[clamp(5.5rem,26vw,24rem)]"
          style={{ ["--d" as string]: "250ms" }}
        >
          {site.name}
        </h1>

        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p
            className="rise display max-w-[22ch] text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.15] text-bone/90"
            style={{ ["--d" as string]: "600ms" }}
          >
            Una historia humana.
            <br />
            Una realidad que merece ser escuchada.
          </p>

          <div className="rise" style={{ ["--d" as string]: "950ms" }}>
            <a href="#introduccion" className="btn btn-bone">
              <span className="btn-label">CONOCE SU HISTORIA</span>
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
