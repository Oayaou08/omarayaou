import { Photo } from "@/components/Photo";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { ShareButton } from "@/components/ShareButton";
import { site } from "@/lib/site";

export function CallToAction() {
  const c = site.contact;
  return (
    <section
      id="compartir"
      aria-labelledby="cta-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-20">
        <Parallax speed={0.14} className="absolute inset-x-0 -bottom-[12%] -top-[12%]">
          <Photo slot="closing" sizes="100vw" />
        </Parallax>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/60" />

      <div className="mx-auto w-full max-w-[110rem] px-5 py-32 sm:px-10">
        <Reveal>
          <h2
            id="cta-title"
            className="display-caps max-w-[18ch] text-[clamp(2.6rem,8.2vw,8rem)] leading-[0.98]"
          >
            Las historias importantes no deberían pasar desapercibidas.
          </h2>
        </Reveal>

        <Reveal delay={250} className="mt-14">
          <ShareButton />
        </Reveal>

        {c && (
          <Reveal delay={350} className="mt-16 max-w-md border-t border-bone/25 pt-8">
            <p className="eyebrow text-clay">Contacto</p>
            {c.note && <p className="mt-3 font-sans text-bone/80">{c.note}</p>}
            <ul className="mt-3 space-y-1 font-sans">
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className="link-u">
                    {c.email}
                  </a>
                </li>
              )}
              {c.phone && (
                <li>
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="link-u">
                    {c.phone}
                  </a>
                </li>
              )}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
