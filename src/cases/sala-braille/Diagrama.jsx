import { useLayoutEffect, useRef } from "react";
import { ICONS } from "../../components/base/Icons.jsx";
import { useDrawWires } from "../../components/case/useDraw.js";

// aula presencial e aula remota: onde cada pessoa está, o que cada uma controla e por onde passa cada conexão
// o contorno tracejado é um lugar. O Bluetooth fica sempre dentro dele; quem liga um lugar ao outro é a sala online do aplicativo
const Kit = ({ on, w, h, children }) => (
  <svg className={`eb-kit${on ? " is-on" : ""}`} viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
    {children}
  </svg>
);

const KitTablet = () => (
  <Kit w={76} h={54}>
    <rect x="1.5" y="1.5" width="73" height="51" rx="7" />
    <path d="M12 15h2M12 27h2M12 39h2M22 15h34M22 27h40M22 39h28" />
  </Kit>
);

const KitPhone = () => (
  <Kit w={36} h={54}>
    <rect x="1.5" y="1.5" width="33" height="51" rx="7" />
    <path d="M14 44h8" />
  </Kit>
);

const KitCell = ({ dots, on }) => (
  <Kit w={40} h={56} on={on}>
    <rect x="1.5" y="1.5" width="37" height="53" rx="6" />
    {[1, 2, 3, 4, 5, 6].map(d => (
      <circle key={d} cx={d < 4 ? 14 : 26} cy={14 + ((d - 1) % 3) * 14} r="3.6" className={dots.includes(d) ? "is-up" : undefined} />
    ))}
  </Kit>
);

const KitSlate = () => (
  <Kit w={76} h={56}>
    <rect x="1.5" y="12.5" width="73" height="31" rx="6" />
    {Array.from({ length: 16 }, (_, i) => (
      <circle key={i} cx={13.5 + (i % 8) * 7} cy={i < 8 ? 24 : 32} r="1.6" className="is-up" />
    ))}
  </Kit>
);

const LinkTag = ({ icon, children, on }) => (
  <span className={`eb-via${on ? " is-on" : ""}`}>
    {icon}
    {children}
  </span>
);

const Actor = ({ who, kit, children }) => (
  <div className="st-do eb-actor">
    <span className="sg-chip sg-chip--quiet">{who}</span>
    {kit}
    <span>{children}</span>
  </div>
);

export function ClassModes({ tags: [teacher, student, bt, room, chosen, free], modes }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const draw = () =>
      ref.current.querySelectorAll(".eb-scene").forEach(sc => {
        const o = sc.getBoundingClientRect(),
          at = el => {
            const r = el.getBoundingClientRect();
            return { x: r.left - o.left + r.width / 2, t: r.top - o.top, b: r.bottom - o.top };
          };
        const q = k => [...sc.querySelectorAll(k)],
          put = (k, d) => sc.querySelector(`path[data-k="${k}"]`)?.setAttribute("d", d);
        const actors = q(".eb-actor").map(at),
          via = at(sc.querySelector(".eb-via.is-on")),
          host = actors[actors.length - 1];
        put("trunk", `M${host.x} ${host.b}V${via.t}`);
        q(".eb-dev")
          .map(at)
          .forEach((d, i) => {
            const m = (via.b + d.t) / 2;
            put(i, d.x === via.x ? `M${via.x} ${via.b}V${d.t}` : `M${via.x} ${via.b}C${via.x} ${m + 6} ${d.x} ${m - 6} ${d.x} ${d.t}`);
          });
        if (actors[1]) {
          const r = at(sc.querySelector(".eb-via:not(.is-on)"));
          put("up", `M${actors[0].x} ${actors[0].b}V${r.t}`);
          put("down", `M${r.x} ${r.b}V${actors[1].t}`);
        }
      });
    const ro = new ResizeObserver(draw);
    ref.current.querySelectorAll(".eb-scene").forEach(x => ro.observe(x));
    draw();
    return () => ro.disconnect();
  }, [modes]);
  useDrawWires(ref);
  const kits = [
    [<KitCell dots={[1, 4]} />, <KitCell dots={[1]} />, <KitCell dots={[2, 3, 4]} />],
    [<KitCell on dots={[1, 4]} />, <KitSlate />],
  ];
  return (
    <div className="eb-modes" ref={ref}>
      {modes.map(([title, places, acts, cap, alt], k) => {
        const devs = (
          <div className="eb-devs">
            {kits[k].map((kit, i) => (
              <div key={i} className={`eb-dev${k && !i ? " is-on" : ""}`}>
                {kit}
                <span>{k ? [chosen, free][i] : student}</span>
              </div>
            ))}
          </div>
        );
        const blue = (
          <LinkTag on icon={ICONS.bluetooth}>
            {bt}
          </LinkTag>
        );
        return (
          <div className="eb-mode" key={title}>
            <h3>{title}</h3>
            <div className="eb-scene" role="img" aria-label={alt}>
              <svg className="st-wires" aria-hidden="true">
                {k > 0 && (
                  <>
                    <path data-k="up" className="is-app" />
                    <path data-k="down" className="is-app" />
                  </>
                )}
                <path data-k="trunk" />
                {kits[k].map((x, i) => (
                  <path key={i} data-k={i} />
                ))}
              </svg>
              <div className="eb-zone">
                <b>{places[0]}</b>
                <Actor who={teacher} kit={<KitTablet />}>
                  {acts[0]}
                </Actor>
                {!k && (
                  <>
                    {blue}
                    {devs}
                  </>
                )}
              </div>
              {k > 0 && (
                <>
                  <LinkTag icon={ICONS.globe}>{room}</LinkTag>
                  <div className="eb-zone">
                    <b>{places[1]}</b>
                    <Actor who={student} kit={<KitPhone />}>
                      {acts[1]}
                    </Actor>
                    {blue}
                    {devs}
                  </div>
                </>
              )}
            </div>
            <p>{cap}</p>
          </div>
        );
      })}
    </div>
  );
}
