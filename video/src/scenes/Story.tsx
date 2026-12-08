import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, F, H, W, display, mono, pop } from "../theme";
import { clamp, ease, popIn, sec } from "../anim";
import { Phone, Sticker, Student, Workbench } from "../components";

// ============ SCENE 1: two students walk past their favourite spots (0 → 12.7s) ============

const T1 = 0;
const at1 = (s: number) => sec(s - T1);

type ShopKind = "cafe" | "barber" | "clinic";

const Shop: React.FC<{ kind: ShopKind; x: number; f: number }> = ({ kind, x, f }) => {
  const base = 860; // ground line
  const w = 560;
  const h = 520;
  const cfg = {
    cafe: { wall: C.cream, awning: C.matcha, sign: "leaf & whisk", signFont: F.serif, signBg: C.green, signColor: C.cream },
    barber: { wall: C.white, awning: C.ink, sign: "KANTO CUTS", signFont: F.display, signBg: C.signal, signColor: C.ink },
    clinic: { wall: "#e8eef0", awning: C.steel, sign: "little clinic", signFont: F.body, signBg: C.white, signColor: C.ink },
  }[kind];
  const stripes = `repeating-linear-gradient(90deg, ${cfg.awning} 0 56px, ${C.white} 56px 112px)`;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: base - h, width: w, height: h }}>
      {/* building */}
      <div style={{ position: "absolute", inset: 0, background: cfg.wall, border: `6px solid ${C.ink}`, borderRadius: "20px 20px 0 0" }} />
      {/* sign */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 34, height: 88, background: cfg.signBg, border: `5px solid ${C.ink}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `6px 6px 0 ${C.ink}` }}>
        <span style={{ fontFamily: cfg.signFont, fontWeight: kind === "barber" ? 800 : 600, fontStretch: "115%", fontSize: kind === "cafe" ? 52 : 46, color: cfg.signColor, fontStyle: kind === "cafe" ? "italic" : "normal", letterSpacing: kind === "barber" ? "0.02em" : "-0.01em" }}>{cfg.sign}</span>
      </div>
      {/* awning */}
      <div style={{ position: "absolute", left: -18, right: -18, top: 150, height: 70, background: stripes, border: `5px solid ${C.ink}`, borderRadius: "8px 8px 30px 30px" }} />
      {/* window */}
      <div style={{ position: "absolute", left: 40, top: 250, width: 260, height: 190, background: "#cfe0e6", border: `5px solid ${C.ink}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -40, top: -20, width: 60, height: 260, background: "rgba(255,255,255,0.6)", transform: "rotate(25deg)" }} />
        {kind === "cafe" && (
          <div style={{ position: "absolute", left: 90, top: 70, width: 80, height: 90 }}>
            <div style={{ width: 80, height: 70, background: C.matcha, border: `5px solid ${C.ink}`, borderRadius: "0 0 26px 26px" }} />
          </div>
        )}
        {kind === "clinic" && (
          <div style={{ position: "absolute", left: 85, top: 50, width: 90, height: 90 }}>
            <div style={{ position: "absolute", left: 30, top: 0, width: 30, height: 90, background: "#e05a4f", border: `4px solid ${C.ink}` }} />
            <div style={{ position: "absolute", left: 0, top: 30, width: 90, height: 30, background: "#e05a4f", border: `4px solid ${C.ink}` }} />
          </div>
        )}
        {kind === "barber" && (
          <div style={{ position: "absolute", left: 70, top: 40, ...mono(26, { color: C.ink }) }}>
            OPEN
            <br />
            8AM–8PM
          </div>
        )}
      </div>
      {/* door */}
      <div style={{ position: "absolute", right: 50, top: 250, width: 150, height: h - 250, background: kind === "cafe" ? C.wood : C.steel, border: `5px solid ${C.ink}`, borderBottom: "none", borderRadius: "12px 12px 0 0" }}>
        <div style={{ position: "absolute", right: 18, top: 120, width: 16, height: 16, borderRadius: 8, background: C.signal, border: `4px solid ${C.ink}` }} />
      </div>
      {/* barber pole */}
      {kind === "barber" && (
        <div style={{ position: "absolute", left: -46, top: 230, width: 34, height: 200, border: `5px solid ${C.ink}`, borderRadius: 18, overflow: "hidden", background: `repeating-linear-gradient(-35deg, #e05a4f 0 18px, ${C.white} 18px 36px, #3b6fb6 36px 54px, ${C.white} 54px 72px)`, backgroundPosition: `0 ${f * 3}px` }} />
      )}
    </div>
  );
};

// A jeepney driving past in the mid-ground, for local colour
const Jeepney: React.FC<{ x: number; f: number }> = ({ x, f }) => {
  const bounce = Math.sin(f * 0.9) * 2;
  return (
    <div style={{ position: "absolute", left: x, top: 650 + bounce, width: 520, height: 170, opacity: 0.95 }}>
      <div style={{ position: "absolute", left: 0, top: 30, width: 520, height: 110, background: C.signal, border: `6px solid ${C.ink}`, borderRadius: "30px 60px 16px 16px" }} />
      <div style={{ position: "absolute", left: 40, top: 0, width: 400, height: 46, background: C.white, border: `6px solid ${C.ink}`, borderRadius: "18px 18px 0 0", display: "flex", alignItems: "center", justifyContent: "center", ...mono(24) }}>MAKATI – QUIAPO</div>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: 30 + i * 84, top: 52, width: 64, height: 44, background: "#cfe0e6", border: `5px solid ${C.ink}`, borderRadius: 8 }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: 108, width: 520, height: 14, background: `repeating-linear-gradient(90deg, #e05a4f 0 30px, #3b6fb6 30px 60px)` }} />
      {[80, 400].map((wx) => (
        <div key={wx} style={{ position: "absolute", left: wx, top: 118, width: 62, height: 62, borderRadius: 31, background: C.ink, border: `6px solid ${C.ink}`, transform: `rotate(${f * -20}deg)` }}>
          <div style={{ position: "absolute", inset: 12, borderRadius: 30, background: C.mist }} />
        </div>
      ))}
    </div>
  );
};

export const SceneStreet: React.FC = () => {
  const f = useCurrentFrame();
  // camera scroll: slow on each shop while it's mentioned, quick in between
  const o = interpolate(
    f,
    [0, at1(5.4), at1(7.6), at1(8.5), at1(10.3), at1(11.1), at1(12.7)].map((v) => v),
    [-1050, -170, -90, 560, 620, 1270, 1330],
    { ...clamp, easing: Easing.inOut(Easing.cubic) },
  );
  const shops: { kind: ShopKind; wx: number; at: number; label: string; rot: number }[] = [
    { kind: "cafe", wx: 1000, at: at1(6.8), label: "best matcha ★", rot: -6 },
    { kind: "barber", wx: 1700, at: at1(9.04), label: "everyone swears by it", rot: 5 },
    { kind: "clinic", wx: 2400, at: at1(10.96), label: "right down the street", rot: -4 },
  ];
  const skyline = o * 0.35;
  const jeepX = interpolate(f, [at1(1.2), at1(6.5)], [W + 300, -900], clamp) - o * 0.2;
  const titleOut = interpolate(f, [at1(5.2), at1(5.6)], [1, 0], clamp);
  const zoomOut = 1 + ease(f, at1(12.2), 15) * 0.0; // keep framing; S2 does the zoom
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `scale(${zoomOut})` }}>
      <Workbench />
      {/* sun */}
      <div style={{ position: "absolute", left: 1640 - skyline * 0.2, top: 170, opacity: 1 - titleOut * 0.0, width: 200, height: 200, borderRadius: 100, background: C.signal, border: `6px solid ${C.ink}` }} />
      {/* skyline */}
      {Array.from({ length: 16 }).map((_, i) => {
        const bw = 120 + ((i * 53) % 90);
        const bh = 220 + ((i * 97) % 260);
        return <div key={i} style={{ position: "absolute", left: i * 210 - skyline - 200, top: 860 - bh - 60, width: bw, height: bh, background: C.mist, opacity: 0.55, borderRadius: "10px 10px 0 0" }} />;
      })}
      <Jeepney x={jeepX} f={f} />
      {/* shops */}
      {shops.map((s) => (
        <Shop key={s.kind} kind={s.kind} x={s.wx - o} f={f} />
      ))}
      {/* sidewalk */}
      <div style={{ position: "absolute", left: 0, top: 860, width: W, height: H - 860, background: C.soft, borderTop: `6px solid ${C.ink}` }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: ((i * 200 - o) % (W + 200) + W + 200) % (W + 200) - 100, top: 0, width: 5, height: 70, background: C.ink, opacity: 0.25 }} />
        ))}
        <div style={{ position: "absolute", left: 0, top: 70, width: W, height: 6, background: C.ink, opacity: 0.25 }} />
      </div>
      {/* labels over each shop */}
      {shops.map((s) => (
        <Sticker key={s.label} at={s.at} x={s.wx - o} y={240} rotate={s.rot} size={34} bg={C.white} shadow={7}>
          {s.label}
        </Sticker>
      ))}
      {/* the two students */}
      <Student variant="b" x={430} y={905} walk={f} scale={0.95} look={Math.sin(f / 40)} />
      <Student variant="a" x={620} y={915} walk={f} scale={1} />
      {/* opening titles */}
      <div style={{ opacity: titleOut }}>
        <Sticker at={6} x={110} y={120} rotate={-3} bg={C.ink} color={C.paper} size={26} anchor="left">
          One random afternoon
        </Sticker>
        <div style={{ position: "absolute", left: 110, top: 190, zIndex: 2 }}>
          {["Two", "Benildean", "students."].map((wd, i) => {
            const p = popIn(f, at1(1.76) + i * 6);
            return (
              <span key={wd} style={{ display: "inline-block", marginRight: 26, transform: `translateY(${(1 - p) * 60}px) rotate(${(1 - p) * -8}deg)`, opacity: Math.min(1, p * 1.5), ...display(108) }}>
                {i === 1 ? <span style={{ background: C.signal, padding: "0 14px", border: `5px solid ${C.ink}`, borderRadius: 14, boxShadow: `7px 7px 0 ${C.ink}`, display: "inline-block" }}>{wd}</span> : wd}
              </span>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 114, top: 330, ...mono(28, { color: C.steel }), opacity: ease(f, at1(3.5), 10) }}>DLS–College of Saint Benilde, Manila</div>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 2: great businesses… but online? nowhere (12.7 → 17.3s) ============

const T2 = 12.7;
const at2 = (s: number) => sec(s - T2);

export const SceneNowhere: React.FC = () => {
  const f = useCurrentFrame();
  const phoneIn = popIn(f, 2, { damping: 13, stiffness: 120 });
  const query = "matcha near me";
  const typed = Math.floor(interpolate(f, [at2(13.2), at2(14.3)], [0, query.length], clamp));
  const results = [
    { name: "leaf & whisk", sub: "Café · 4.9 ★" },
    { name: "Kanto Cuts", sub: "Barbershop · 4.8 ★" },
    { name: "little clinic", sub: "Clinic · 4.7 ★" },
  ];
  const nowhere = at2(15.92);
  const shakeX = f > nowhere && f < nowhere + 14 ? Math.sin((f - nowhere) * 2.5) * (14 - (f - nowhere)) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Workbench color={C.soft} />
      {/* headline stack */}
      <div style={{ position: "absolute", left: 120, top: 210 }}>
        {[
          { t: "Great", at: at2(12.8) },
          { t: "businesses.", at: at2(13.2) },
        ].map((l) => {
          const p = popIn(f, l.at);
          return (
            <div key={l.t} style={{ ...display(130), transform: `translateX(${(1 - p) * -80}px)`, opacity: Math.min(1, p * 1.4) }}>
              {l.t}
            </div>
          );
        })}
        <div style={{ height: 40 }} />
        <div style={{ ...display(96, { color: C.steel }), opacity: ease(f, at2(14.72), 6), transform: `translateY(${(1 - ease(f, at2(14.72), 10)) * 30}px)` }}>But online?</div>
        <div style={{ marginTop: 18, transform: `rotate(-3deg) scale(${interpolate(popIn(f, nowhere, { damping: 8, stiffness: 260 }), [0, 1], [2, 1])})`, opacity: f >= nowhere ? 1 : 0, transformOrigin: "left center", display: "inline-block" }}>
          <span style={{ ...display(96, { color: C.paper }), background: C.ink, padding: "8px 26px", borderRadius: 18, display: "inline-block", boxShadow: `9px 9px 0 ${C.signal}` }}>Nowhere.</span>
        </div>
      </div>
      {/* phone with search */}
      <Phone x={1400 + shakeX} y={interpolate(phoneIn, [0, 1], [1500, 560])} rotate={interpolate(phoneIn, [0, 1], [14, 4])} scale={0.95}>
        <div style={{ padding: "80px 28px 0", fontFamily: F.body }}>
          <div style={{ ...mono(20, { color: C.steel }), marginBottom: 18 }}>Search</div>
          <div style={{ height: 70, borderRadius: 35, border: `4px solid ${C.ink}`, display: "flex", alignItems: "center", padding: "0 26px", fontSize: 30, fontWeight: 600, color: C.ink }}>
            {query.slice(0, typed)}
            <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, marginLeft: 2 }}>|</span>
          </div>
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 22 }}>
            {results.map((r, i) => {
              const p = popIn(f, at2(14.72) + i * 5);
              const stamped = f >= nowhere + i * 3;
              return (
                <div key={r.name} style={{ position: "relative", borderRadius: 22, border: `4px solid ${C.ink}`, padding: "20px 22px", background: C.paper, transform: `scale(${p})`, opacity: Math.min(1, p * 2) }}>
                  <div style={{ fontSize: 30, fontWeight: 700, color: C.ink }}>{r.name}</div>
                  <div style={{ fontSize: 22, color: C.steel, marginTop: 4 }}>{r.sub}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                    <span style={{ ...mono(15), padding: "5px 9px", borderRadius: 9, background: C.white, border: `3px solid ${C.ink}` }}>Call</span>
                    <span style={{ ...mono(15), padding: "5px 9px", borderRadius: 9, background: C.white, border: `3px solid ${C.ink}` }}>Directions</span>
                    <span style={{ ...mono(15, { color: C.steel }), padding: "5px 9px", borderRadius: 9, border: `3px dashed ${C.steel}`, textDecoration: "line-through" }}>Website</span>
                  </div>
                  {stamped && (
                    <div style={{ position: "absolute", right: -14, top: 62, transform: `rotate(${-12 + i * 6}deg) scale(${interpolate(popIn(f, nowhere + i * 3, { damping: 8, stiffness: 280 }), [0, 1], [2.2, 1])})`, ...mono(24, { color: "#d6453a" }), border: `5px solid #d6453a`, borderRadius: 10, padding: "4px 12px", background: "rgba(255,255,255,0.9)" }}>
                      NO WEBSITE
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

// ============ SCENE 3: and then it clicked (17.3 → 21.2s) ============

const T3 = 17.3;
const at3 = (s: number) => sec(s - T3);

export const SceneClick: React.FC = () => {
  const f = useCurrentFrame();
  const click = at3(18.08);
  const on = f >= click;
  const flash = interpolate(f, [click, click + 4, click + 10], [0, 1, 0], clamp);
  const bulbP = popIn(f, click, { damping: 7, stiffness: 240 });
  const handled = at3(20.24);
  const stampP = popIn(f, handled, { damping: 8, stiffness: 300, mass: 0.6 });
  const sh = f > handled && f < handled + 12 ? Math.sin((f - handled) * 3) * (12 - (f - handled)) * 1.6 : 0;
  const rays = 16;
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translate(${sh}px, ${sh * 0.5}px)` }}>
      <AbsoluteFill style={{ background: on ? C.signal : C.ink }} />
      {on && (
        <AbsoluteFill style={{ transform: `rotate(${(f - click) * 0.6}deg) scale(1.6)` }}>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            {Array.from({ length: rays }).map((_, i) => {
              const a0 = (i / rays) * Math.PI * 2;
              const a1 = a0 + Math.PI / rays;
              const R = 2000;
              return <path key={i} d={`M${W / 2} ${H / 2} L${W / 2 + Math.cos(a0) * R} ${H / 2 + Math.sin(a0) * R} L${W / 2 + Math.cos(a1) * R} ${H / 2 + Math.sin(a1) * R} Z`} fill="#ffc94f" />;
            })}
          </svg>
        </AbsoluteFill>
      )}
      {/* students close-up, looking at each other */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H }}>
        <Student variant="b" x={330} y={1360} walking={false} scale={1.9} look={1} surprise={on ? 1 : 0} />
        <div style={{ position: "absolute", left: 1590 - 228, top: 1360 - 798, transform: "scaleX(-1)", width: 456, height: 798 }}>
          <Student variant="a" x={228} y={798} walking={false} scale={1.9} look={1} surprise={on ? 1 : 0} />
        </div>
      </div>
      {/* "and then…" */}
      {!on && (
        <div style={{ position: "absolute", width: W, top: 330, textAlign: "center", ...display(110, { color: C.paper }), opacity: ease(f, 2, 8) }}>
          and then<span style={{ color: C.signal }}>…</span>
        </div>
      )}
      {/* lightbulb */}
      <div style={{ position: "absolute", left: W / 2 - 110, top: on ? 70 : 520, transform: `scale(${on ? bulbP : 0.6}) rotate(${on ? Math.sin(f / 5) * 4 : 0}deg)`, opacity: on ? 1 : ease(f, 8, 10) * 0.35, transition: "none" }}>
        <svg width={220} height={300} viewBox="0 0 220 300">
          <path d="M110 12 A 92 92 0 0 1 166 176 L 160 214 L 60 214 L 54 176 A 92 92 0 0 1 110 12 Z" fill={on ? C.white : C.steel} stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
          <path d="M82 150 L 100 118 L 120 150 L 138 118" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <rect x="62" y="214" width="96" height="26" rx="6" fill={C.mist} stroke={C.ink} strokeWidth={9} />
          <rect x="70" y="240" width="80" height="24" rx="6" fill={C.mist} stroke={C.ink} strokeWidth={9} />
          <rect x="88" y="264" width="44" height="20" rx="8" fill={C.ink} />
        </svg>
      </div>
      {on && (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const a = -Math.PI / 2 + (i - 4.5) * 0.32;
            const t = ease(f, click, 10);
            const r0 = 170 + t * 20;
            const r1 = 210 + t * 70;
            const cx = W / 2;
            const cy = 190;
            return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={C.ink} strokeWidth={12} strokeLinecap="round" opacity={0.9} />;
          })}
        </svg>
      )}
      {on && (
        <Sticker at={click + 2} x={W / 2 + 230} y={110} rotate={10} bg={C.white} size={40}>
          click!
        </Sticker>
      )}
      {/* "What if we just…" */}
      <div style={{ position: "absolute", width: W, top: 430, display: "flex", justifyContent: "center", gap: 28 }}>
        {["What", "if", "we", "just…"].map((wd, i) => {
          const st = [19.04, 19.2, 19.36, 19.6][i];
          const p = popIn(f, at3(st));
          return (
            <span key={wd} style={{ ...display(110), transform: `translateY(${(1 - p) * 50}px)`, opacity: f >= at3(st) ? 1 : 0 }}>
              {wd}
            </span>
          );
        })}
      </div>
      {/* HANDLED IT? stamp */}
      {f >= handled && (
        <div style={{ position: "absolute", width: W, top: 570, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(-4deg) scale(${interpolate(stampP, [0, 1], [3, 1])})`, background: C.ink, borderRadius: 30, padding: "18px 56px", boxShadow: `14px 14px 0 ${C.white}`, ...display(190, { color: C.paper }) }}>
            handled it<span style={{ color: C.signal }}>?</span>
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: C.white, opacity: flash }} />
    </AbsoluteFill>
  );
};
