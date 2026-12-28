import type { ArticleBlock } from "@/types";
import { fold } from "@/lib/format";

export const anchor = (text: string) => fold(text).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose-pl max-w-[var(--container-read)]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": return <h2 key={i} id={anchor(b.text)}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "p": return <p key={i} className={i === 0 ? "t-lead" : undefined}>{b.text}</p>;
          case "ul": return <ul key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ol>;
          case "table": return (
            <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tabela"><table className="t-data w-full min-w-[32rem] border-collapse text-left text-base">
              <thead><tr>{b.rows[0]!.map((c, j) => <th key={j} scope="col" className="border-b-2 border-grafit py-2.5 pr-5 align-bottom font-semibold">{c}</th>)}</tr></thead>
              <tbody>{b.rows.slice(1).map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j} className="border-b border-line py-2.5 pr-5 align-top">{c}</td>)}</tr>)}</tbody>
            </table></div>);
        }
      })}
    </div>
  );
}
