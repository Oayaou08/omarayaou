import Link from "next/link";
import { site } from "@/lib/site";

/** Plantilla de páginas legales. El texto debe redactarlo el titular del sitio. */
export function LegalPage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <main id="contenido" className="mx-auto min-h-[100svh] max-w-3xl px-5 py-24 sm:px-10">
      <Link href="/" className="eyebrow link-u text-clay">
        ← {site.name}
      </Link>
      <h1 className="display mt-10 text-5xl">{title}</h1>
      <div className="prose-editorial mt-10 space-y-5 text-bone/85">
        <p className="border border-dashed border-clay/60 p-5 text-clay">
          Texto pendiente. Este documento debe redactarlo y publicarlo el responsable del sitio
          antes de la puesta en producción (identidad del titular, finalidad y base jurídica de
          los datos que se traten, derechos de las personas, cookies si las hubiera).
        </p>
        {children}
        <p className="text-sm text-bone/55">
          Esta web, tal y como está entregada, no utiliza cookies propias ni de terceros, no
          incluye formularios y no recoge datos personales.
        </p>
      </div>
    </main>
  );
}
