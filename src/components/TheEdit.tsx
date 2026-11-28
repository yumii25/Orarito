import edit from "@/content/core/edit-toothpaste.json";

// "The Edit" (her yes 28 Nov): the toothpaste comparison as a shop-by-concern shelf instead of a table.
// Server markup + vanilla JS (public/js/edit.js) so it also works in the static preview. Words = core-01 table, unchanged.
// Colour carries meaning: sage = your pick / Established · khaki = Moderate · blush + terracotta = Still being studied.
type T = (typeof edit.types)[number] & { notRec?: boolean };
function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*[^*]+\*)/g).map((p, i) => (p.startsWith("*") && p.endsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>))}</>;
}
const lv = edit.levels as Record<string, string>;
export function TheEdit() {
  const first = edit.concerns[0];
  const types = edit.types as T[];
  const order = [...first.show, ...types.map((t) => t.id).filter((id) => !first.show.includes(id))];
  return (
    <div className="edit" data-edit>
      <p className="caps-label">THE EDIT · TOOTHPASTE</p>
      <p className="mt-2 font-display font-light text-[30px] md:text-[40px] leading-[1.1]"><Rich text={edit.title} /></p>
      <p className="mt-2 text-[17px]">{edit.dek}</p>
      <p className="caps-label mt-6 text-[12px]">What do you notice?</p>
      <div className="edit-chips mt-3" role="group" aria-label="Choose what you notice">
        {edit.concerns.map((c, i) => <button key={c.id} type="button" className="edit-chip" data-c={c.id} data-line={c.line} data-show={c.show.join(",")} aria-pressed={i === 0 ? "true" : "false"}>{c.label}</button>)}
      </div>
      <p className="edit-line mt-5" data-edit-line aria-live="polite"><strong>YOUR DECISION</strong><span data-edit-text>{first.line}</span></p>
      <ul className="edit-shelf mt-6" data-edit-shelf>
        {order.map((id, k) => {
          const t = types.find((x) => x.id === id)!;
          const shown = first.show.includes(id);
          const surf = t.notRec ? "edit-muted" : k === 0 ? "c-sage" : "c-stone";
          return (
            <li key={id} className={`edit-card ${surf}`} data-id={id} data-notrec={t.notRec ? "1" : undefined} hidden={!shown}>
              <span className="edit-pick" aria-hidden={k !== 0}>{k === 0 ? "YOUR PICK" : ""}</span>
              {t.notRec && <span className="edit-not">NOT RECOMMENDED</span>}
              <h3 className="font-display text-[28px] leading-[1.1]"><Rich text={t.name} /></h3>
              {t.sub && <p className="text-[14px] opacity-80">{t.sub}</p>}
              <dl className="edit-rows">
                <div><dt>What it does</dt><dd>{t.does}</dd></div>
                <div><dt>For you if</dt><dd>{t.forYou}</dd></div>
                {t.cant && <div><dt>It can&rsquo;t</dt><dd>{t.cant}</dd></div>}
              </dl>
              <div className="mt-auto pt-4 flex flex-wrap items-center gap-3">
                {!t.notRec && <span className={`quiz-level quiz-level--${t.level}`}>{lv[t.level]}</span>}
                {t.note && <span className="text-[13px] opacity-80">{t.note}</span>}
              </div>
              {!t.notRec && <button type="button" className="edit-save" data-save={id} aria-pressed="false">Save to my routine</button>}
            </li>
          );
        })}
      </ul>
      <button type="button" className="edit-all mt-5" data-edit-all aria-expanded="false">See all 8 types</button>
      <p className="mt-4 text-[13px] opacity-80">Written by a dentist · content under medical review</p>
    </div>
  );
}
