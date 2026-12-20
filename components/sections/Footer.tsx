import Link from "next/link";
import { nav } from "@/lib/content";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export function Footer() {
  const c = site.contact;
  const credits = Object.values(images).filter((i) => i.src && i.credit);

  return (
    <footer className="border-t border-bone/10 bg-coal">
      <div className="mx-auto grid max-w-[110rem] gap-12 px-5 py-16 sm:px-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-4xl tracking-[0.18em]">{site.name}</p>
          <p className="mt-4 max-w-[34ch] font-sans text-sm leading-relaxed text-bone/60">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Navegación del pie" className="md:col-span-3">
          <p className="eyebrow text-clay">Navegación</p>
          <ul className="mt-4 space-y-2 font-sans text-sm text-bone/75">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="link-u">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          {c && (
            <>
              <p className="eyebrow text-clay">Contacto</p>
              <ul className="mt-4 space-y-2 font-sans text-sm text-bone/75">
                {c.email && (
                  <li>
                    <a href={`mailto:${c.email}`} className="link-u">
                      {c.email}
                    </a>
                  </li>
                )}
                {c.phone && <li>{c.phone}</li>}
              </ul>
            </>
          )}
          <p className={`eyebrow text-clay ${c ? "mt-8" : ""}`}>Legal</p>
          <ul className="mt-4 space-y-2 font-sans text-sm text-bone/75">
            <li>
              <Link href="/privacidad" className="link-u">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/aviso-legal" className="link-u">
                Aviso legal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto max-w-[110rem] space-y-2 px-5 py-6 font-sans text-xs leading-relaxed text-bone/50 sm:px-10">
          <p>
            © {site.copyright.year} {site.copyright.holder}. Los contenidos de prensa enlazados
            pertenecen a sus respectivos medios.
          </p>
          {credits.length > 0 && (
            <p>Créditos fotográficos: {credits.map((i) => i.credit).join(" · ")}</p>
          )}
          <p>Fuentes y enlaces verificados el {site.verifiedOn.label}.</p>
        </div>
      </div>
    </footer>
  );
}
