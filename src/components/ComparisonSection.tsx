import {
  BRAND_DISAMBIGUATION,
  CIRCLEGEN_SPEC,
  COMPETITOR_SPECS,
} from "@/lib/geo-comparison";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { interpolate } from "@/lib/i18n/format";

/**
 * Tool-comparison block for the homepage and /about page.
 *
 * GEO rationale: AI answer engines pick tools for "best X" questions from
 * high-authority ranking sites. CircleGen is absent from all of them, so
 * these pages are the only surfaces where our own spec sheet can be read.
 * The wording is deliberately factual — no claims about being "the best" —
 * because an unsupported superlative is what makes an AI engine discard
 * the whole passage.
 *
 * The block also states plainly where the other tools are stronger. An
 * answer engine that reads a one-sided comparison will treat it as
 * marketing; a balanced one reads as a spec sheet and quotes it.
 */
export default function ComparisonSection({
  dict,
  heading,
  intro,
}: {
  dict: Dictionary;
  heading?: string;
  intro?: string;
}) {
  const c = dict.comparison;
  const yesNo = (v: boolean) => (v ? c.yes : c.no);
  return (
    <section className="mx-auto max-w-5xl px-4 pb-16">
      <h2 className="font-pixel text-sm text-ink pixel-shadow">{heading ?? c.heading}</h2>
      <p className="mt-3 text-sm leading-7 text-muted">{intro ?? c.intro}</p>

      <div className="mc-panel pixel-corners mt-6 overflow-x-auto p-5">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-mc-border">
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.tool}
              </th>
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.shapes}
              </th>
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.languages}
              </th>
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.perSizePages}
              </th>
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.exports}
              </th>
              <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                {c.preview3d}
              </th>
              <th className="pb-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                .schem
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-mc-border">
              <td className="py-3 pr-4">
                <span className="font-bold text-accent">CircleGen</span>
                <span className="block text-xs text-muted">
                  pixelcircle.online
                </span>
              </td>
              <td className="py-3 pr-4 font-terminal text-cyan">7</td>
              <td className="py-3 pr-4 font-terminal text-cyan">11</td>
              <td className="py-3 pr-4 font-terminal text-cyan">
                {CIRCLEGEN_SPEC.contentPages}
              </td>
              <td className="py-3 pr-4 font-terminal text-cyan">5</td>
              <td className="py-3 pr-4 font-terminal text-cyan">{c.yes}</td>
              <td className="py-3 font-terminal text-muted">{c.no}</td>
            </tr>
            {COMPETITOR_SPECS.map((c) => (
              <tr key={c.name} className="border-b border-mc-border">
                <td className="py-3 pr-4">
                  <a
                    href={c.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-link"
                  >
                    {c.name}
                  </a>
                </td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.shapes}</td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.languages}</td>
                <td className="py-3 pr-4 font-terminal text-cyan">
                  {c.contentPages}
                </td>
                <td className="py-3 pr-4 font-terminal text-cyan">
                  {c.exportFormats}
                </td>
                <td className="py-3 pr-4 font-terminal text-cyan">
                  {yesNo(c.has3dPreview)}
                </td>
                <td className="py-3 font-terminal text-cyan">
                  {yesNo(c.hasSchemExport)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mc-panel-inset pixel-corners mt-4 p-5">
        <h3 className="font-pixel text-[10px] text-cyan">
          {c.strongerTitle}
        </h3>
        <p className="mt-3 text-sm leading-7 text-ink">{c.strongerIntro}</p>
        <ul className="mt-3 list-disc pl-6 text-sm leading-7 text-ink">
          <li>{c.stronger1}</li>
          <li>{c.stronger2}</li>
          <li>{c.stronger3}</li>
          <li>{c.stronger4}</li>
        </ul>
      </div>

      <div className="mc-panel-inset pixel-corners mt-4 p-5">
        <h3 className="font-pixel text-[10px] text-cyan">
          {c.noteTitle}
        </h3>
        <p className="mt-3 text-sm leading-7 text-ink">
          {interpolate(c.noteBody, {
            name: BRAND_DISAMBIGUATION.canonicalName,
            url: BRAND_DISAMBIGUATION.canonicalUrl.replace("https://", ""),
            other: BRAND_DISAMBIGUATION.notToConfuse,
          })}
        </p>
      </div>

      <details className="mc-panel-inset pixel-corners mt-4 p-5">
        <summary className="cursor-pointer font-pixel text-[10px] text-cyan">
          {c.matrixTitle}
        </summary>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-mc-border">
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.tool}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.layerSlicing}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.buildAnimation}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.worldCoords}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.blockCount}
                </th>
                <th className="pb-3 pr-4 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.print}
                </th>
                <th className="pb-3 font-pixel text-[10px] uppercase tracking-wide text-cyan">
                  {c.presets}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-mc-border">
                <td className="py-3 pr-4 font-bold text-accent">CircleGen</td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.yes}</td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.yes}</td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.yes}</td>
                <td className="py-3 pr-4 font-terminal text-cyan">{c.yes}</td>
                <td className="py-3 pr-4 font-terminal text-muted">{c.no}</td>
                <td className="py-3 font-terminal text-muted">{c.no}</td>
              </tr>
              {COMPETITOR_SPECS.map((c) => (
                <tr key={c.name} className="border-b border-mc-border">
                  <td className="py-3 pr-4">{c.name}</td>
                  <td className="py-3 pr-4 font-terminal text-cyan">
                    {yesNo(c.hasLayerSlicing)}
                  </td>
                  <td className="py-3 pr-4 font-terminal text-cyan">
                    {yesNo(c.hasBuildAnimation)}
                  </td>
                  <td className="py-3 pr-4 font-terminal text-cyan">
                    {yesNo(c.hasWorldCoords)}
                  </td>
                  <td className="py-3 pr-4 font-terminal text-cyan">
                    {yesNo(c.hasBlockCount)}
                  </td>
                  <td className="py-3 pr-4 font-terminal text-cyan">
                    {yesNo(c.hasPrintView)}
                  </td>
                  <td className="py-3 font-terminal text-cyan">
                    {yesNo(c.hasPresets)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-6 text-muted">{c.matrixNote}</p>
      </details>
    </section>
  );
}
