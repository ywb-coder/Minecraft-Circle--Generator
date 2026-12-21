import type { Metadata } from "next";
import Link from "@/components/StaticLink";
import ArticleMeta from "@/components/ArticleMeta";
import SeoShell from "@/app/_seo/shell";
import ArticleJsonLd from "@/app/_seo/article-jsonld";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale } from "@/lib/i18n/locales";
import { SITE_URL } from "@/lib/config";
import { pageSocialMetadata } from "@/lib/metadata";
import { blogHreflang } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Minecraft Circle Sizes: Complete Chart for Every Build Type",
  description:
    "Find the perfect Minecraft circle size for towers, wells, arenas, and domes. Complete chart with block counts and recommendations.",
  alternates: {
    canonical: `${SITE_URL}/blog/minecraft-circle-sizes/`,
    languages: blogHreflang("minecraft-circle-sizes"),
  },
  ...pageSocialMetadata({
    title: "Minecraft Circle Sizes: Complete Chart for Every Build Type",
    description:
      "Find the perfect Minecraft circle size for towers, wells, arenas, and domes. Complete chart with block counts and recommendations.",
    path: "/blog/minecraft-circle-sizes/",
    locale: defaultLocale,
    image: "/shape-pngs/circle-21.webp",
    type: "article",
  }),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What size circle do I need for a Minecraft well?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A diameter of 7–9 blocks works best for most wells. Diameter 7 gives a cozy 16-block hollow ring, while diameter 9 provides more room with 24 blocks. Either size looks natural as a well opening.",
      },
    },
    {
      "@type": "Question",
      name: "How many stacks of blocks do I need for a circle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the diameter and whether the circle is hollow or filled. A hollow diameter-21 circle needs 56 blocks (1 stack). A filled diameter-21 needs 349 blocks (about 5.5 stacks). Use the chart above to find exact stack counts.",
      },
    },
    {
      "@type": "Question",
      name: "What is the biggest practical circle in Minecraft?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Diameter 101 (filled: 8,021 blocks, ~125 stacks) is a realistic upper limit for most survival builds. Larger diameters like 125+ are possible but require significant resource gathering. In creative mode, there is no practical limit — diameter 255 is the maximum for a single plane.",
      },
    },
  ],
};

export default async function MinecraftCircleSizesPage() {
  const dict = await getDictionary(defaultLocale);
  return (
    <SeoShell dict={dict} locale={defaultLocale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ArticleJsonLd
        title="Minecraft Circle Sizes: Complete Chart for Every Build Type"
        description="Find the perfect Minecraft circle size for towers, wells, arenas, and domes. Complete chart with block counts and recommendations."
        path="/blog/minecraft-circle-sizes/"
        locale="en"
        images={["/shape-pngs/circle-21.webp", "/shape-pngs/circle-101.webp"]}
        published="2026-09-10"
        updated="2026-10-21"
      />
      <div className="mx-auto max-w-3xl">
        <h1 className="pixel-shadow font-pixel text-lg text-ink sm:text-xl">
          Minecraft Circle Sizes: Complete Chart for Every Build Type
        </h1>
        <ArticleMeta published="2026-09-10" updated="2026-10-21" />

        <section className="mc-panel pixel-corners mt-8 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">Quick Answer</h2>
          <div className="mt-3 rounded-sm border-2 border-cyan/30 bg-cyan/5 p-4 text-sm leading-7 text-ink">
            <ul className="space-y-1">
              <li>
                <strong className="text-ink">Tiny details and decorations:</strong> diameter
                5–7
              </li>
              <li>
                <strong className="text-ink">Wells and chimneys:</strong> diameter 7–9
              </li>
              <li>
                <strong className="text-ink">Watchtowers and ponds:</strong> diameter 9–11
              </li>
              <li>
                <strong className="text-ink">Fountains and small rooms:</strong> diameter
                11–15
              </li>
              <li>
                <strong className="text-ink">Tower bases and platforms:</strong> diameter
                15–21
              </li>
              <li>
                <strong className="text-ink">Arenas and large rooms:</strong> diameter 21–31
              </li>
              <li>
                <strong className="text-ink">Castle walls and dome bases:</strong> diameter
                31–51
              </li>
              <li>
                <strong className="text-ink">Large arenas and city walls:</strong> diameter
                41–81
              </li>
              <li>
                <strong className="text-ink">Mega builds and stadiums:</strong> diameter 81+
              </li>
            </ul>
          </div>
          <figure className="mt-5 border-2 border-mc-border bg-panel-2 p-3">
            <img
              src="/shape-pngs/circle-21.webp"
              alt="Generated blueprint of a 21-block-diameter Minecraft circle for arenas and large rooms"
              width={461}
              height={461}
              loading="lazy"
              className="mx-auto h-auto w-full max-w-[260px] [image-rendering:pixelated]"
            />
            <figcaption className="mt-3 text-sm leading-6 text-muted">
              Generated diagram, not an in-game screenshot: diameter 21 uses a
              56-block hollow ring and 349 filled blocks.
            </figcaption>
          </figure>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">
            Detailed Size Guide by Build Type
          </h2>

          <h3 className="mt-4 text-sm font-bold text-ink">Wells</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            A diameter of 7–9 blocks is the sweet spot for wells. Diameter 7
            gives you a 16-block ring that feels cozy and natural. Diameter 9
            (24 blocks) leaves room for a water source block in the center and
            looks more proportional on most builds.
          </p>

          <h3 className="mt-4 text-sm font-bold text-ink">Towers</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            Watchtowers work best at diameter 9–11. Taller towers and turret
            bases benefit from diameter 15–21, which gives you enough interior
            space for a spiral staircase or ladder. For castle keeps, diameter
            21–31 provides a roomy interior.
          </p>

          <h3 className="mt-4 text-sm font-bold text-ink">Arenas</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            Small combat arenas need at least diameter 21 (56 hollow blocks).
            Medium arenas at diameter 31 (84 blocks) give enough room for
            mob-spawning or PvP. Large spectator arenas reach diameter 41–51
            (112–144 blocks) for a grand feel.
          </p>

          <h3 className="mt-4 text-sm font-bold text-ink">Domes</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            Dome bases follow the same sizing as arenas. A diameter-21 dome
            fits a small house inside. Diameter-31 domes make impressive
            greenhouses or observatories. Diameter-41+ domes are statement
            pieces that dominate the landscape.
          </p>

          <h3 className="mt-4 text-sm font-bold text-ink">Stadiums</h3>
          <p className="mt-1 text-sm leading-7 text-muted">
            Stadiums and colosseums typically use diameter 51–81. At these
            sizes, the curve looks smooth and the interior can hold seating
            tiers, courts, or tracks. Budget 144–228 blocks for the
            perimeter ring alone.
          </p>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">
            Complete Circle Size Reference Chart
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm text-ink">
              <thead>
                <tr className="border-b-2 border-mc-border">
                  <th className="px-3 py-2 text-left font-pixel text-[10px] text-cyan">
                    Diameter
                  </th>
                  <th className="px-3 py-2 text-left font-pixel text-[10px] text-cyan">
                    Hollow Blocks
                  </th>
                  <th className="px-3 py-2 text-left font-pixel text-[10px] text-cyan">
                    Filled Blocks
                  </th>
                  <th className="px-3 py-2 text-left font-pixel text-[10px] text-cyan">
                    Stacks Needed
                  </th>
                  <th className="px-3 py-2 text-left font-pixel text-[10px] text-cyan">
                    Best Build Types
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm leading-7">
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">5</td>
                  <td className="px-3 py-2">12</td>
                  <td className="px-3 py-2">21</td>
                  <td className="px-3 py-2">&lt;1</td>
                  <td className="px-3 py-2">Tiny details</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">7</td>
                  <td className="px-3 py-2">16</td>
                  <td className="px-3 py-2">37</td>
                  <td className="px-3 py-2">&lt;1</td>
                  <td className="px-3 py-2">Well openings</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">9</td>
                  <td className="px-3 py-2">24</td>
                  <td className="px-3 py-2">69</td>
                  <td className="px-3 py-2">2</td>
                  <td className="px-3 py-2">Watchtowers</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">11</td>
                  <td className="px-3 py-2">28</td>
                  <td className="px-3 py-2">97</td>
                  <td className="px-3 py-2">2</td>
                  <td className="px-3 py-2">Fountains</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">15</td>
                  <td className="px-3 py-2">40</td>
                  <td className="px-3 py-2">177</td>
                  <td className="px-3 py-2">3</td>
                  <td className="px-3 py-2">Tower bases</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">21</td>
                  <td className="px-3 py-2">56</td>
                  <td className="px-3 py-2">349</td>
                  <td className="px-3 py-2">6</td>
                  <td className="px-3 py-2">Arenas</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">31</td>
                  <td className="px-3 py-2">84</td>
                  <td className="px-3 py-2">749</td>
                  <td className="px-3 py-2">12</td>
                  <td className="px-3 py-2">Castle walls</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">41</td>
                  <td className="px-3 py-2">112</td>
                  <td className="px-3 py-2">1,313</td>
                  <td className="px-3 py-2">21</td>
                  <td className="px-3 py-2">Large arenas</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">51</td>
                  <td className="px-3 py-2">144</td>
                  <td className="px-3 py-2">2,053</td>
                  <td className="px-3 py-2">33</td>
                  <td className="px-3 py-2">City walls</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">65</td>
                  <td className="px-3 py-2">180</td>
                  <td className="px-3 py-2">3,313</td>
                  <td className="px-3 py-2">52</td>
                  <td className="px-3 py-2">Mega domes</td>
                </tr>
                <tr className="border-b border-mc-border/50">
                  <td className="px-3 py-2">81</td>
                  <td className="px-3 py-2">228</td>
                  <td className="px-3 py-2">5,169</td>
                  <td className="px-3 py-2">81</td>
                  <td className="px-3 py-2">Stadiums</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">101</td>
                  <td className="px-3 py-2">284</td>
                  <td className="px-3 py-2">8,021</td>
                  <td className="px-3 py-2">126</td>
                  <td className="px-3 py-2">Megabuilds</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted">
            Counts come from the CircleGen blueprint. A block is filled when its
            center lies inside a circle of the stated diameter; the hollow
            count is the one-block edge of that disc — the same convention
            as the standard Minecraft circle charts.
          </p>
          <figure className="mt-5 border-2 border-mc-border bg-panel-2 p-3">
            <img
              src="/shape-pngs/circle-101.webp"
              alt="Generated blueprint of a 101-block-diameter Minecraft circle for megabuilds"
              width={424}
              height={424}
              loading="lazy"
              className="mx-auto h-auto w-full max-w-[300px] [image-rendering:pixelated]"
            />
            <figcaption className="mt-3 text-sm leading-6 text-muted">
              Generated blueprint, not an in-game screenshot: diameter 101 is a
              practical upper limit for most survival builds, with a 284-block
              hollow ring.
            </figcaption>
          </figure>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">
            How to Choose the Right Size
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-ink">
            <li>
              <strong className="text-ink">Viewing distance:</strong> If the
              structure will be seen from far away (like a city wall or
              lighthouse), go bigger. Diameter 31+ reads as a clean circle
              from 100+ blocks away.
            </li>
            <li>
              <strong className="text-ink">Wall thickness:</strong> Consider
              whether you need a 1-block-thick ring or a thicker wall. A
              2-block-thick wall at diameter 21 gives an inner diameter of 17,
              which still feels spacious.
            </li>
            <li>
              <strong className="text-ink">Interior space:</strong> Measure how
              much room you need inside. A diameter-15 circle gives roughly a
              13×13 interior. Diameter-21 gives roughly 19×19. Plan for
              furniture, stairs, and movement.
            </li>
            <li>
              <strong className="text-ink">Material needs:</strong> Filled
              circles scale with the square of the radius. A diameter-31
              filled circle needs 749 blocks (about 12 stacks) — manageable
              in survival. A diameter-51 filled circle needs 2,053 blocks (33
              stacks), which requires significant mining.
            </li>
          </ul>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">
            Material Planning Tips
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink">
            One stack in Minecraft holds 64 blocks. Use this to plan your
            resource gathering:
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-ink">
            <li>
              <strong className="text-ink">Hollow circles</strong> are
              dramatically cheaper than filled ones. A hollow diameter-51
              circle needs only 144 blocks (about 2.3 stacks), while the filled
              version needs 2,053 (33 stacks).
            </li>
            <li>
              <strong className="text-ink">Domes multiply the cost.</strong> A
              full sphere uses roughly 4× the blocks of a single circle slice.
              A diameter-21 sphere uses about 898 blocks (14 stacks) for
              the hollow shell.
            </li>
            <li>
              <strong className="text-ink">Plan for extras.</strong> Budget
              10–15% more blocks than the chart says. You will misplace
              blocks, adjust the design, and want matching stair/slab
              variants for decoration.
            </li>
            <li>
              <strong className="text-ink">Use the generator first.</strong>{" "}
              Get the exact block count from{" "}
              <Link href="/" className="pixel-link">
                CircleGen
              </Link>{" "}
              before you start mining. There is nothing worse than being 20
              blocks short of finishing a dome.
            </li>
          </ul>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">
            How This Guide Was Made
          </h2>
          <p className="mt-3 text-sm leading-7 text-ink">
            Every count and blueprint on this page comes from the same
            discrete-circle algorithm that powers the CircleGen generator, and
            the numbers were checked against generator output rather than
            estimated by hand. This is a reference built from that grid math; we
            do not claim hands-on in-game testing of every build.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            Found a size or count that does not match the generator? Send a
            correction through the{" "}
            <Link href="/contact/" className="pixel-link">
              contact page
            </Link>{" "}
            and we will fix it.
          </p>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">FAQ</h2>
          <div className="mt-3 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-ink">
                What size circle do I need for a Minecraft well?
              </h3>
              <p className="mt-1 text-sm leading-7 text-muted">
                A diameter of 7–9 blocks works best for most wells. Diameter 7
                gives a cozy 16-block hollow ring, while diameter 9 provides
                more room with 24 blocks. Either size looks natural as a well
                opening.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink">
                How many stacks of blocks do I need for a circle?
              </h3>
              <p className="mt-1 text-sm leading-7 text-muted">
                It depends on the diameter and whether the circle is hollow or
                filled. A hollow diameter-21 circle needs 56 blocks (1 stack).
                A filled diameter-21 needs 349 blocks (about 5.5 stacks). Use
                the chart above to find exact stack counts.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-ink">
                What is the biggest practical circle in Minecraft?
              </h3>
              <p className="mt-1 text-sm leading-7 text-muted">
                Diameter 101 (filled: 8,021 blocks, ~125 stacks) is a
                realistic upper limit for most survival builds. Larger
                diameters like 125+ are possible but require significant
                resource gathering. In creative mode, there is no practical
                limit — diameter 255 is the maximum for a single plane.
              </p>
            </div>
          </div>
        </section>

        <section className="mc-panel pixel-corners mt-6 p-5">
          <h2 className="font-pixel text-[10px] text-cyan">Related Guides</h2>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-ink">
            <li>
              <Link
                href="/blog/minecraft-sphere-guide/"
                className="pixel-link"
              >
                Minecraft Sphere Guide
              </Link>{" "}
              — choose a diameter and stack circle slices into a round sphere.
            </li>
            <li>
              <Link href="/blog/minecraft-dome-guide/" className="pixel-link">
                Minecraft Dome Guide
              </Link>{" "}
              — match a flat base to the dome height for roofs and interiors.
            </li>
            <li>
              <Link
                href="/blog/minecraft-tower-guide/"
                className="pixel-link"
              >
                Minecraft Tower Guide
              </Link>{" "}
              — turn a footprint into a tower plan with interior and stair
              checks.
            </li>
            <li>
              <Link href="/blog/minecraft-oval-guide/" className="pixel-link">
                Minecraft Oval Guide
              </Link>{" "}
              — build stretched circular footprints for ponds and tables.
            </li>
            <li>
              <Link href="/dome/31/" className="pixel-link">
                Diameter-31 dome blueprint
              </Link>{" "}
              — see how a 31-block base stacks up layer by layer.
            </li>
          </ul>
        </section>

        <div className="mt-8">
          <Link href="/blog/" className="pixel-link text-sm">
            ← Back to Blog
          </Link>
        </div>
      </div>
    </SeoShell>
  );
}
