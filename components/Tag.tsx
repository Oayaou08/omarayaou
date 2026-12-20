import { claimKinds, type ClaimKind } from "@/lib/content";

const styles: Record<ClaimKind, string> = {
  hecho: "border-bone/70 text-bone",
  testimonio: "border-clay text-clay",
  version: "border-stone text-stone",
  institucional: "border-sand/70 text-sand",
};

/** Etiqueta que distingue hecho / testimonio / versión / posición institucional. */
export function Tag({ kind }: { kind: ClaimKind }) {
  return (
    <span
      className={`eyebrow inline-block border px-2 py-1 !text-[0.62rem] ${styles[kind]}`}
      title={claimKinds[kind].note}
    >
      {claimKinds[kind].label}
    </span>
  );
}
