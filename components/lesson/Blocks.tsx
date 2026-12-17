import type { Block } from "@/lib/lesson-types";

const MONTHS = ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"];
const NOTE_LABEL = { muhim: "Muhim", ehtiyot: "Ehtiyot bo'ling", eslab: "Eslab qoling" } as const;

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="blk reveal">
      <figcaption>{title}</figcaption>
      {children}
    </figure>
  );
}

function fmt(n: number): string {
  return String(n).replace(".", ",");
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i} className="ptext reveal">
                {b.text}
              </p>
            );

          case "list":
            return (
              <div key={i} className="blk reveal">
                {b.title && <h4>{b.title}</h4>}
                <ul className="bl">
                  {b.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            );

          case "note":
            return (
              <div key={i} className={`call ${b.kind} reveal`} role="note">
                <b>{NOTE_LABEL[b.kind]}</b>
                <span>{b.text}</span>
              </div>
            );

          case "tree":
            return (
              <Card key={i} title={b.title}>
                <div className="tree">
                  <div className="root">{b.root}</div>
                  <div className="stem" aria-hidden="true" />
                  <div className="grps">
                    {b.groups.map((g) => (
                      <div key={g.name} className="grp">
                        <b>{g.name}</b>
                        <ul>
                          {g.items.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );

          case "flow":
            return (
              <Card key={i} title={b.title}>
                <ol className="flow">
                  {b.steps.map((s, k) => (
                    <li key={s.label}>
                      <span className="k">{k + 1}</span>
                      <span>
                        <b>{s.label}</b>
                        {s.sub && <small>{s.sub}</small>}
                      </span>
                    </li>
                  ))}
                </ol>
              </Card>
            );

          case "bars": {
            const max = Math.max(...b.items.map((x) => x.value));
            return (
              <Card key={i} title={b.title}>
                <div className="bars">
                  {b.items.map((x) => {
                    const left = x.from !== undefined ? (x.from / max) * 100 : 0;
                    const width = ((x.value - (x.from ?? 0)) / max) * 100;
                    const range = x.from !== undefined ? `${fmt(x.from)}–${fmt(x.value)}` : fmt(x.value);
                    return (
                      <div key={x.label} className="brow">
                        <div className="lab">
                          <span>{x.label}</span>
                          <span className="val">
                            {range} {b.unit}
                          </span>
                        </div>
                        <div className="track" aria-hidden="true">
                          <i style={{ left: `${left}%`, width: `${Math.max(width, 1.5)}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {b.note && <p className="small">{b.note}</p>}
              </Card>
            );
          }

          case "cal":
            return (
              <Card key={i} title={b.title}>
                <div className="cal">
                  <div className="mon" aria-hidden="true">
                    {MONTHS.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  {b.rows.map((r) => (
                    <div key={r.label}>
                      <div className="lab">
                        {r.label}{" "}
                        <span className="small">({r.ranges.map(([a, z]) => (a === z ? MONTHS[a - 1] : `${MONTHS[a - 1]}–${MONTHS[z - 1]}`)).join(", ")})</span>
                      </div>
                      <div className="rowg" aria-hidden="true">
                        {r.ranges.map(([a, z]) => (
                          <span key={a} className="seg" style={{ gridColumn: `${a} / ${z + 1}` }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {b.note && <p className="small">{b.note}</p>}
              </Card>
            );

          case "table":
            return (
              <Card key={i} title={b.title}>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        {b.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, k) => (
                            <td key={k}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            );

          case "react":
            return (
              <Card key={i} title={b.title}>
                <div className="react">
                  <div className="side">
                    {b.left.map((x, k) => (
                      <span key={x} className="chem">
                        {k > 0 && <i aria-hidden="true">+ </i>}
                        {x}
                      </span>
                    ))}
                  </div>
                  <div className="arrow">
                    {b.via && <span className="via">{b.via}</span>}
                    <span className="ar" aria-label="hosil qiladi">
                      ⟶
                    </span>
                  </div>
                  <div className="side">
                    {b.right.map((x, k) => (
                      <span key={x} className="chem out">
                        {k > 0 && <i aria-hidden="true">+ </i>}
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
                {b.note && <p className="small">{b.note}</p>}
              </Card>
            );

          case "time":
            return (
              <Card key={i} title={b.title}>
                <ol className="tl">
                  {b.items.map((x) => (
                    <li key={x.when + x.what}>
                      <b>{x.when}</b>
                      <span>{x.what}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            );

          case "plants":
            return (
              <Card key={i} title={b.title}>
                <div className="pl">
                  {b.items.map((x) => (
                    <div key={x.latin} className="spec">
                      <span className="part">{x.part}</span>
                      <b>{x.uz}</b>
                      <span className="plat">{x.latin}</span>
                      <span className="small">{x.use}</span>
                    </div>
                  ))}
                </div>
              </Card>
            );

          case "mono":
            return (
              <Card key={i} title={b.title}>
                <div className="pl mono">
                  {b.items.map((x, k) => (
                    <details key={`${x.latin}-${k}`} className="spec mono-item">
                      <summary>
                        <span className="part">
                          {x.part}
                          {x.family ? ` · ${x.family}` : ""}
                        </span>
                        <b>{x.uz}</b>
                        <span className="plat">{x.latin}</span>
                      </summary>
                      <dl>
                        {x.tarkib && (
                          <>
                            <dt>Tarkibi</dt>
                            <dd>{x.tarkib}</dd>
                          </>
                        )}
                        {x.use && (
                          <>
                            <dt>Qo&apos;llanilishi</dt>
                            <dd>{x.use}</dd>
                          </>
                        )}
                        {x.prep && (
                          <>
                            <dt>Preparatlari</dt>
                            <dd>{x.prep}</dd>
                          </>
                        )}
                        {x.note && (
                          <>
                            <dt>Eslatma</dt>
                            <dd>{x.note}</dd>
                          </>
                        )}
                      </dl>
                    </details>
                  ))}
                </div>
              </Card>
            );

          case "compare":
            return (
              <Card key={i} title={b.title}>
                <div className="cmp">
                  {[b.a, b.b].map((s, k) => (
                    <div key={s.name} className={`side${k}`}>
                      <b>{s.name}</b>
                      <ul>
                        {s.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            );

          case "scale":
            return (
              <Card key={i} title={b.title}>
                <div className="scale" style={{ background: `linear-gradient(to right, ${b.stops.map((s) => s.color).join(", ")})` }} aria-hidden="true" />
                <div className="scale-l">
                  {b.stops.map((s) => (
                    <span key={s.label}>{s.label}</span>
                  ))}
                </div>
                {b.note && <p className="small">{b.note}</p>}
              </Card>
            );
        }
      })}
    </>
  );
}
