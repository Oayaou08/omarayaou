import { Photo } from "@/components/Photo";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { Tag } from "@/components/Tag";
import { claimKinds, press, story, type ClaimKind } from "@/lib/content";

const pressById = Object.fromEntries(press.map((p) => [p.id, p]));

function Sources({ ids }: { ids: string[] }) {
  return (
    <span className="ml-1 whitespace-nowrap font-sans text-[0.78rem] text-stone">
      {"· "}
      {ids.map((id, i) => {
        const p = pressById[id];
        return (
          <span key={id}>
            {i > 0 && ", "}
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u text-bone/70 hover:text-bone"
            >
              {p.outlet.split(" (")[0]}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </span>
        );
      })}
    </span>
  );
}

export function Story() {
  return (
    <section id="historia" aria-labelledby="story-title" className="relative bg-ink">
      <div className="mx-auto max-w-[110rem] px-5 pb-10 pt-28 sm:px-10 md:pt-44">
        <Reveal>
          <p className="eyebrow text-clay">La historia</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 id="story-title" className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6.8rem)]">
            Una cronología, con sus fuentes.
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <dl className="mt-14 grid max-w-4xl gap-4 border-t border-bone/15 pt-8 sm:grid-cols-2">
            {(Object.keys(claimKinds) as ClaimKind[]).map((k) => (
              <div key={k} className="flex flex-col items-start gap-2">
                <dt>
                  <Tag kind={k} />
                </dt>
                <dd className="font-sans text-sm text-bone/60">{claimKinds[k].note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <ol className="mx-auto max-w-[110rem] px-5 sm:px-10">
        {story.map((block) => (
          <li key={block.id} className="border-t border-bone/10 py-16 md:py-28">
            <div className="grid gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <Reveal className="md:sticky md:top-28">
                  <time
                    dateTime={block.dateISO}
                    className="display block text-[clamp(1.8rem,3.6vw,3.2rem)] text-clay"
                  >
                    {block.dateLabel}
                  </time>
                </Reveal>
              </div>

              <div className="md:col-span-8">
                <Reveal>
                  <h3 className="display text-[clamp(2rem,4.6vw,4.2rem)]">{block.title}</h3>
                </Reveal>

                <div className="mt-10 space-y-8">
                  {block.claims.map((c, i) => (
                    <Reveal key={i} delay={i * 90}>
                      <div className="border-l border-bone/15 pl-5 sm:pl-7">
                        <Tag kind={c.kind} />
                        <p className="prose-editorial mt-3 text-bone/90">
                          {c.text}
                          <Sources ids={c.sources} />
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>

            {block.photo && (
              <Reveal className="mt-16 md:mt-24">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-coal md:aspect-[21/9]">
                  <Parallax speed={0.1} className="absolute inset-x-0 -bottom-[10%] -top-[10%]">
                    <Photo slot={block.photo} sizes="(min-width: 1536px) 1400px, 100vw" />
                  </Parallax>
                </div>
              </Reveal>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
