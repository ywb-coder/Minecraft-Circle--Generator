import Link from "@/components/StaticLink";

const sizes = [
  { href: "/fr/circle/15/", label: "Cercle 15x15" },
  { href: "/fr/circle/21/", label: "Cercle 21x21" },
  { href: "/fr/circle/33/", label: "Cercle 33x33" },
  { href: "/fr/circle/41/", label: "Cercle 41x41" },
  { href: "/fr/circle/101/", label: "Cercle 101x101" },
  { href: "/fr/sphere/15/", label: "Sphère 15" },
  { href: "/fr/dome/15/", label: "Dôme 15" },
];

/**
 * French counterpart of SpanishGuide. GSC 2026-09-20..12-19: "cercle
 * minecraft" 213 impressions at position 5.35 with 0.47% CTR while /fr/
 * sits at position 24.15 — the French home needs the same topical depth
 * and contextual size links the Spanish home already has. Copy is simple
 * factual French mirroring the Spanish section; flagged for native review
 * in optimization-report/29-data-led-round.md.
 */
export default function FrenchGuide() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-10">
      <div className="mc-panel pixel-corners p-5">
        <h2 className="font-pixel text-sm text-ink pixel-shadow">
          Comment faire un cercle parfait dans Minecraft
        </h2>
        <p className="mt-3 text-sm leading-7 text-ink">
          Minecraft est fait de blocs carrés, donc un cercle est toujours une
          approximation. La clé est de choisir un{" "}
          <strong>diamètre impair</strong> (7, 9, 11, 15…) : il a un seul
          bloc central et le motif reste symétrique sur les deux axes. Les
          diamètres pairs ont un centre de 2×2 et conviennent mieux aux murs
          et aux enclos.
        </p>
        <p className="mt-3 text-sm leading-7 text-ink">
          Plus le diamètre est grand, plus la courbe est régulière. Un contour
          de diamètre 15 utilise 40 blocs, un de 21 en utilise 56 et un de 33 en
          utilise 92. Pour un puits ou une cheminée, 7–9 suffit ; pour une
          base de tour, 15–21 ; pour une arène ou des remparts, 31–51.
        </p>
        <p className="mt-3 text-sm leading-7 text-ink">
          Que vous cherchiez un <strong>cercle Minecraft</strong> ou un{" "}
          <strong>rond Minecraft</strong>, le principe est le même : le
          générateur ci-dessus dessine le contour bloc par bloc, avec le
          nombre exact de blocs pour chaque diamètre.
        </p>
        <p className="mt-3 text-sm leading-7 text-muted">
          Le motif fonctionne de la même façon en Java et en Bedrock. Pour le
          guide complet, avec le tableau des tailles et les erreurs
          fréquentes, lisez{" "}
          <Link href="/fr/blog/minecraft-circle-guide/" className="pixel-link">
            le guide du cercle Minecraft, étape par étape
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {sizes.map((item) => (
            <Link key={item.href} href={item.href} className="mc-btn px-3! py-1!">
              <span className="font-pixel text-[10px]">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
