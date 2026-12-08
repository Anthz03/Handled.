import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, F, H, W, display, mono, pop } from "../theme";
import { clamp, ease, popIn, sec } from "../anim";
import { Laptop, LogoMark, Phone, Pin, Sticker, TapeBand, Wordmark, Workbench } from "../components";

// ============ SCENE 4: Hi, we're Handled. What we build. (21.2 → 29.45s) ============

const T4 = 21.2;
const at4 = (s: number) => sec(s - T4);

const ServiceIcon: React.FC<{ kind: "web" | "book" | "auto" }> = ({ kind }) => {
  const s = { stroke: C.ink, strokeWidth: 7, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={120} height={120} viewBox="0 0 100 100">
      {kind === "web" && (
        <g>
          <rect x="8" y="16" width="84" height="68" rx="10" fill={C.white} {...{ stroke: C.ink, strokeWidth: 7 }} />
          <line x1="8" y1="34" x2="92" y2="34" {...s} />
          <circle cx="20" cy="25" r="3" fill={C.ink} />
          <circle cx="31" cy="25" r="3" fill={C.ink} />
          <rect x="20" y="46" width="34" height="8" rx="4" fill={C.ink} />
          <rect x="20" y="62" width="56" height="6" rx="3" fill={C.mist} />
        </g>
      )}
      {kind === "book" && (
        <g>
          <rect x="10" y="18" width="80" height="70" rx="10" fill={C.white} stroke={C.ink} strokeWidth={7} />
          <line x1="10" y1="38" x2="90" y2="38" {...s} />
          <line x1="30" y1="10" x2="30" y2="26" {...s} />
          <line x1="70" y1="10" x2="70" y2="26" {...s} />
          <path d="M34 62 L 46 74 L 68 50" {...s} />
        </g>
      )}
      {kind === "auto" && (
        <g>
          <circle cx="50" cy="50" r="30" fill={C.white} stroke={C.ink} strokeWidth={7} />
          <path d="M54 26 L 38 54 L 52 54 L 46 76 L 64 46 L 50 46 Z" fill={C.signal} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

export const SceneHandled: React.FC = () => {
  const f = useCurrentFrame();
  // circle iris reveal from the yellow scene
  const iris = ease(f, 0, 16);
  const assemble = ease(f, at4(21.4), 18);
  const markSpin = (1 - assemble) * -180;
  // logo moves up once the services start
  const move = ease(f, at4(23.1), 18);
  const logoY = interpolate(move, [0, 1], [430, 170]);
  const logoScale = interpolate(move, [0, 1], [1, 0.55]);
  const cards = [
    { t: "Websites", kind: "web" as const, at: at4(23.44), bg: C.signal, rot: -4 },
    { t: "Booking & ordering", kind: "book" as const, at: at4(24.24), bg: C.sand, rot: 3 },
    { t: "Simple automations", kind: "auto" as const, at: at4(26.16), bg: C.white, rot: -2 },
  ];
  const local = at4(27.36);
  const manila = at4(28.32);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: C.signal }}>
      <AbsoluteFill style={{ clipPath: `circle(${iris * 140}% at 50% 50%)` }}>
        <Workbench />
        {/* logo lockup */}
        <div style={{ position: "absolute", left: 0, width: W, top: logoY, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, transform: `translateY(-50%) scale(${logoScale})` }}>
          <div style={{ transform: `rotate(${markSpin}deg) scale(${0.3 + assemble * 0.7})` }}>
            <LogoMark size={230} assemble={assemble} accent={C.signal} />
          </div>
          <Wordmark size={250} at={at4(22.16)} />
        </div>
        <div style={{ position: "absolute", width: W, top: 640, textAlign: "center", ...mono(34, { color: C.steel }), opacity: ease(f, at4(22.5), 8) * (1 - move) }}>
          we build it. you run your business.
        </div>
        {/* service cards */}
        <div style={{ position: "absolute", left: 0, width: W, top: 330, display: "flex", justifyContent: "center", gap: 56 }}>
          {cards.map((c) => {
            const p = popIn(f, c.at, { damping: 10, stiffness: 160 });
            return (
              <div key={c.t} style={{ width: 470, height: 400, borderRadius: 34, background: c.bg, ...pop(14), padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between", transform: `translateY(${(1 - p) * 600}px) rotate(${c.rot + (1 - p) * 20}deg)`, opacity: f >= c.at ? 1 : 0 }}>
                <ServiceIcon kind={c.kind} />
                <div>
                  <div style={mono(22, { color: C.ink, opacity: 0.7 })}>we build</div>
                  <div style={{ ...display(52), marginTop: 10, lineHeight: 1.02 }}>{c.t}</div>
                </div>
              </div>
            );
          })}
        </div>
        {/* for local businesses in Metro Manila */}
        <div style={{ position: "absolute", width: W, top: 830, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, opacity: f >= local ? 1 : 0, transform: `translateY(${(1 - ease(f, local, 10)) * 40}px)` }}>
          <span style={display(64)}>for local businesses in</span>
          <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 14, transform: `scale(${f >= manila ? interpolate(popIn(f, manila, { damping: 8, stiffness: 260 }), [0, 1], [1.8, 1]) : 0}) rotate(-3deg)`, background: C.ink, color: C.paper, padding: "8px 26px 8px 16px", borderRadius: 18, boxShadow: `8px 8px 0 ${C.signal}` }}>
            <span style={{ transform: `translateY(${(1 - popIn(f, manila + 3, { damping: 7 })) * -120}px)` }}>
              <Pin size={58} />
            </span>
            <span style={display(64, { color: C.paper })}>Metro Manila</span>
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ SCENE 5: the twist, free homepage preview (29.45 → 37.1s) ============

const T5 = 29.45;
const at5 = (s: number) => sec(s - T5);

// The sample café homepage, built block by block. `b` is 0 → 1 build progress, `fill` 0 → 1 colour.
const CafeSite: React.FC<{ f: number; buildAt: number; fillAt: number }> = ({ f, buildAt, fillAt }) => {
  const blk = (i: number) => popIn(f, buildAt + i * 4, { damping: 12, stiffness: 200 });
  const fill = ease(f, fillAt, 14);
  const mix = (wire: string, real: string) => (fill > 0.5 ? real : wire);
  const box = (i: number, st: React.CSSProperties, children?: React.ReactNode) => (
    <div style={{ position: "absolute", transform: `scale(${blk(i)})`, transformOrigin: "top left", opacity: Math.min(1, blk(i) * 2), border: fill > 0.5 ? "none" : `4px dashed ${C.steel}`, borderRadius: 14, ...st }}>{fill > 0.5 ? children : null}</div>
  );
  return (
    <AbsoluteFill style={{ background: mix(C.white, C.cream), fontFamily: F.body }}>
      {/* browser bar */}
      <div style={{ height: 52, background: "#e9e6df", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", borderBottom: `2px solid #d8d2c4` }}>
        {["#e86a5c", "#f2bf4b", "#6cc161"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <div style={{ marginLeft: 20, flex: 1, height: 30, borderRadius: 15, background: C.white, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 18, color: C.steel }}>leafandwhisk.ph · preview</div>
      </div>
      {box(0, { left: 40, top: 80, width: 1108, height: 64, background: mix("transparent", "transparent") }, (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "100%" }}>
          <span style={{ fontFamily: F.serif, fontStyle: "italic", fontSize: 40, color: C.green, fontWeight: 600 }}>leaf & whisk</span>
          <span style={{ display: "flex", gap: 34, fontSize: 22, color: C.green, fontWeight: 600 }}>
            <span>Menu</span><span>Visit</span><span style={{ background: C.green, color: C.cream, padding: "8px 20px", borderRadius: 20 }}>Order</span>
          </span>
        </div>
      ))}
      {box(1, { left: 40, top: 180, width: 560, height: 300 }, (
        <div>
          <div style={{ fontFamily: F.serif, fontSize: 86, lineHeight: 0.98, color: C.green, fontWeight: 600 }}>Matcha,<br /><i>whisked slow.</i></div>
          <div style={{ fontSize: 24, color: "#666d62", marginTop: 18 }}>Ceremonial-grade tea, made to order in Manila.</div>
        </div>
      ))}
      {box(2, { left: 40, top: 510, width: 260, height: 70 }, (
        <div style={{ width: 260, height: 70, background: C.green, color: C.cream, borderRadius: 35, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700 }}>See the menu →</div>
      ))}
      {box(3, { left: 660, top: 180, width: 488, height: 400, background: fill > 0.5 ? C.matchaPale : "transparent" }, (
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 120, top: 70, width: 250, height: 250, borderRadius: 125, background: C.white, boxShadow: "0 20px 0 rgba(0,0,0,0.06)" }} />
          <div style={{ position: "absolute", left: 150, top: 100, width: 190, height: 190, borderRadius: 95, background: C.matcha }} />
          <div style={{ position: "absolute", left: 190, top: 150, width: 110, height: 60, borderRadius: "50%", border: "6px solid #b7d07f", borderColor: "#b7d07f transparent transparent transparent" }} />
        </div>
      ))}
      {[0, 1, 2].map((i) =>
        box(4 + i, { left: 40 + i * 376, top: 620, width: 356, height: 100, background: fill > 0.5 ? C.white : "transparent" }, (
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 16 }}>
            <div style={{ width: 66, height: 66, borderRadius: 14, background: [C.matcha, C.pink, C.wood][i] }} />
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: C.green }}>{["Iced matcha", "Strawberry matcha", "Hojicha latte"][i]}</div>
              <div style={{ fontSize: 20, color: "#666d62" }}>{["₱180", "₱210", "₱190"][i]}</div>
            </div>
          </div>
        )),
      )}
    </AbsoluteFill>
  );
};

export const SceneTwist: React.FC = () => {
  const f = useCurrentFrame();
  const lapIn = popIn(f, at5(30.5), { damping: 14, stiffness: 110 });
  const twist = popIn(f, at5(29.58));
  const twistOut = ease(f, at5(30.5), 10);
  const free = at5(33.04);
  const nothing = at5(36.0);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Workbench color={C.paper} />
      {/* "Here's the twist." */}
      <div style={{ position: "absolute", width: W, top: interpolate(twistOut, [0, 1], [420, 80]), textAlign: "center", transform: `scale(${interpolate(twistOut, [0, 1], [1, 0.5])}) rotate(${(1 - twist) * -10}deg)`, opacity: Math.min(1, twist * 2) }}>
        <span style={display(150)}>Here’s the <span style={{ background: C.signal, padding: "0 20px", borderRadius: 20, border: `6px solid ${C.ink}`, boxShadow: `9px 9px 0 ${C.ink}`, display: "inline-block", transform: `rotate(${Math.sin(f / 4) * 3}deg)` }}>twist.</span></span>
      </div>
      {/* laptop building the homepage */}
      <Laptop x={interpolate(lapIn, [0, 1], [700, 720])} y={interpolate(lapIn, [0, 1], [1600, 600])} scale={0.78}>
        <CafeSite f={f} buildAt={at5(30.9)} fillAt={at5(32.4)} />
        <div style={{ position: "absolute", right: 24, bottom: 20, ...mono(18, { color: C.steel }) }}>sample made by handled.</div>
      </Laptop>
      <Sticker at={at5(31.52)} x={260} y={250} rotate={-8} bg={C.ink} color={C.paper} size={30}>
        your homepage, first
      </Sticker>
      {/* spinning ₱0 sticker */}
      {f >= free && (
        <div style={{ position: "absolute", left: 1150, top: 230, width: 230, height: 230, transform: `scale(${interpolate(popIn(f, free, { damping: 7, stiffness: 260 }), [0, 1], [2.5, 1])}) rotate(${(f - free) * 1.4}deg)` }}>
          <svg viewBox="0 0 200 200" width={230} height={230}>
            <path d={Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2; const r = i % 2 ? 84 : 98; return `${i ? "L" : "M"}${100 + Math.cos(a) * r} ${100 + Math.sin(a) * r}`; }).join(" ") + "Z"} fill={C.signal} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `rotate(${-(f - free) * 1.4}deg)` }}>
            <div style={display(56)}>FREE</div>
            <div style={mono(20)}>preview</div>
          </div>
        </div>
      )}
      {/* right column copy */}
      <div style={{ position: "absolute", left: 1290, top: 520, width: 580 }}>
        {[
          { t: "See it", at: at5(33.44) },
          { t: "before", at: at5(34.16) },
          { t: "you pay.", at: at5(34.48), hi: true },
        ].map((l) => {
          const p = popIn(f, l.at);
          return (
            <div key={l.t} style={{ ...display(104), transform: `translateX(${(1 - p) * 80}px)`, opacity: f >= l.at ? 1 : 0, marginBottom: 6 }}>
              {l.hi ? <span style={{ background: C.ink, color: C.paper, padding: "0 16px", borderRadius: 16, boxShadow: `8px 8px 0 ${C.signal}` }}>{l.t}</span> : l.t}
            </div>
          );
        })}
        <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 18, opacity: ease(f, at5(35.12), 6) }}>
          <span style={display(44, { color: C.steel })}>Don’t love it?</span>
          {f >= nothing && (
            <span style={{ transform: `rotate(-6deg) scale(${interpolate(popIn(f, nothing, { damping: 8, stiffness: 280 }), [0, 1], [2.2, 1])})`, display: "inline-block", border: `6px solid #d6453a`, color: "#d6453a", borderRadius: 14, padding: "2px 18px", ...display(50, { color: "#d6453a" }), background: "rgba(255,255,255,0.8)" }}>
              Pay ₱0
            </span>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 6: prices out in the open (37.1 → 48.9s) ============

const T6 = 37.1;
const at6 = (s: number) => sec(s - T6);

const PriceTag: React.FC<{ x: number; at: number; name: string; price: number; unit?: string; note: string; bg: string; lines: string[] }> = ({ x, at, name, price, unit, note, bg, lines }) => {
  const f = useCurrentFrame();
  const drop = popIn(f, at, { damping: 12, stiffness: 120 });
  // damped swing on the string
  const t = Math.max(0, f - at);
  const swing = Math.sin(t * 0.22) * 14 * Math.exp(-t * 0.045);
  const count = Math.round(interpolate(f, [at + 4, at + 26], [0, price], { ...clamp, easing: (v) => 1 - Math.pow(1 - v, 3) }));
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: -40, width: 520, transformOrigin: "260px 0px", transform: `translateY(${(1 - drop) * -700}px) rotate(${swing}deg)` }}>
      <div style={{ width: 6, height: 230, background: C.ink, margin: "0 auto" }} />
      <div style={{ position: "relative", background: bg, borderRadius: "40px 40px 34px 34px", ...pop(14), padding: "64px 40px 40px", textAlign: "left" }}>
        <div style={{ position: "absolute", left: "50%", top: 18, width: 30, height: 30, borderRadius: 15, background: C.paper, border: `6px solid ${C.ink}`, transform: "translateX(-50%)" }} />
        <div style={mono(24, { opacity: 0.75 })}>{note}</div>
        <div style={{ ...display(58), marginTop: 10 }}>{name}</div>
        <div style={{ ...display(92), marginTop: 18, display: "flex", alignItems: "baseline" }}>
          ₱{count.toLocaleString("en-US")}
          {unit && <span style={{ ...display(36), marginLeft: 6 }}>{unit}</span>}
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
          {lines.map((l, i) => (
            <div key={l} style={{ fontFamily: F.body, fontSize: 28, fontWeight: 600, color: C.ink, opacity: ease(f, at + 18 + i * 5, 8), display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ width: 26, height: 26, borderRadius: 13, background: C.ink, color: C.paper, fontSize: 16, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>✓</span>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ScenePrices: React.FC = () => {
  const f = useCurrentFrame();
  const head = popIn(f, 2);
  const headUp = ease(f, at6(39.0), 14);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Workbench color={C.soft} />
      <div style={{ position: "absolute", width: W, top: interpolate(headUp, [0, 1], [440, 0]), textAlign: "center", opacity: 1 - headUp, transform: `scale(${head})` }}>
        <span style={display(140)}>Prices, out in the <span style={{ background: C.signal, padding: "0 18px", borderRadius: 18, border: `6px solid ${C.ink}`, display: "inline-block", boxShadow: `9px 9px 0 ${C.ink}` }}>open.</span></span>
      </div>
      <PriceTag x={110} at={at6(39.28)} name="Starter Page" price={8000} note="one-page site" bg={C.white} lines={["Menu, hours & map", "Mobile-friendly"]} />
      <PriceTag x={700} at={at6(41.76)} name="Business Site" price={15000} note="takes bookings" bg={C.signal} lines={["Up to 5 pages", "Booking or order form"]} />
      <PriceTag x={1290} at={at6(44.56)} name="Care Plan" price={1000} unit="/mo" note="optional" bg={C.sand} lines={["Hosting & updates", "Fixes via Messenger"]} />
      {f >= at6(46.8) && (
        <Sticker at={at6(46.8)} x={1700} y={250} rotate={12} bg={C.ink} color={C.signal} size={28}>
          no stress
        </Sticker>
      )}
      <div style={{ position: "absolute", left: 0, top: 870, width: W, opacity: ease(f, at6(40.2), 10) }}>
        <TapeBand y={0} text="50% DOWN · 50% ON LAUNCH · 2 REVISION ROUNDS · 30 DAYS FREE FIXES" dark speed={5} height={60} rotate={-1} />
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 7: AI Messenger assistant (48.9 → 54.15s) ============

const T7 = 48.9;
const at7 = (s: number) => sec(s - T7);

const Bubble: React.FC<{ me?: boolean; at: number; children: React.ReactNode }> = ({ me, at, children }) => {
  const f = useCurrentFrame();
  const p = popIn(f, at, { damping: 12, stiffness: 220 });
  if (f < at) return null;
  return (
    <div style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "82%", transform: `scale(${p})`, transformOrigin: me ? "right bottom" : "left bottom", background: me ? C.ink : C.paper, color: me ? C.paper : C.ink, border: `3px solid ${C.ink}`, borderRadius: me ? "26px 26px 6px 26px" : "26px 26px 26px 6px", padding: "16px 22px", fontFamily: F.body, fontSize: 27, fontWeight: 500, lineHeight: 1.25 }}>
      {children}
    </div>
  );
};

const Typing: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <div style={{ alignSelf: "flex-start", background: C.paper, border: `3px solid ${C.ink}`, borderRadius: "26px 26px 26px 6px", padding: "20px 24px", display: "flex", gap: 8 }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: 13, height: 13, borderRadius: 7, background: C.ink, transform: `translateY(${Math.sin((f - from) * 0.5 - i) * 5}px)` }} />
      ))}
    </div>
  );
};

export const SceneAI: React.FC = () => {
  const f = useCurrentFrame();
  const need = popIn(f, at7(48.96));
  const phoneIn = popIn(f, at7(49.6), { damping: 13, stiffness: 120 });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Workbench color={C.paper} />
      <div style={{ position: "absolute", left: 130, top: 230 }}>
        <div style={{ ...display(150), transform: `rotate(${(1 - need) * -12}deg) scale(${need})`, transformOrigin: "left center" }}>Need more?</div>
        <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 20, opacity: ease(f, at7(50.56), 8), transform: `translateY(${(1 - ease(f, at7(50.56), 12)) * 40}px)` }}>
          <span style={{ ...mono(26), background: C.signal, padding: "8px 16px", borderRadius: 12, ...pop(5, C.ink, 4) }}>add-on</span>
          <span style={display(72)}>AI Messenger</span>
        </div>
        <div style={{ ...display(72), marginTop: 6, opacity: ease(f, at7(51.52), 8) }}>assistant</div>
        <div style={{ marginTop: 44, fontFamily: F.body, fontSize: 40, fontWeight: 600, color: C.steel, opacity: ease(f, at7(52.08), 8), maxWidth: 760 }}>Answers your customers while you’re busy making the matcha.</div>
      </div>
      <Phone x={1430} y={interpolate(phoneIn, [0, 1], [1500, 560])} rotate={interpolate(phoneIn, [0, 1], [-14, -3])} scale={0.95}>
        <div style={{ height: 150, background: C.ink, display: "flex", alignItems: "flex-end", padding: "0 26px 20px", gap: 16 }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: C.matcha, border: `3px solid ${C.paper}` }} />
          <div>
            <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 28, color: C.paper }}>leaf & whisk</div>
            <div style={{ ...mono(16, { color: C.signal }) }}>● replies instantly</div>
          </div>
        </div>
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          <Bubble me at={at7(50.0)}>Hi! Open pa kayo today?</Bubble>
          <Typing from={at7(50.5)} to={at7(51.3)} />
          <Bubble at={at7(51.3)}>Yes! Open 8AM–6PM. Want me to reserve a table?</Bubble>
          <Bubble me at={at7(52.3)}>Sige, 2 pax at 3PM 🙏</Bubble>
          <Typing from={at7(52.7)} to={at7(53.3)} />
          <Bubble at={at7(53.3)}>Booked for 3PM. See you! ✓</Bubble>
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

// ============ SCENE 8: We build it. You run your business. (54.15 → 56.65s) ============

const T8 = 54.15;
const at8 = (s: number) => sec(s - T8);

export const SceneTagline: React.FC = () => {
  const f = useCurrentFrame();
  const split = ease(f, 0, 12);
  const you = ease(f, at8(55.2), 12);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: C.signal }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, background: C.ink, clipPath: `polygon(0 0, ${interpolate(split, [0, 1], [0, 52])}% 0, ${interpolate(split, [0, 1], [0, 36])}% 100%, 0 100%)` }} />
      <div style={{ position: "absolute", left: 120, top: 300, ...display(150, { color: C.paper }), transform: `translateX(${(1 - split) * -400}px)` }}>
        We build
        <br />
        it<span style={{ color: C.signal }}>.</span>
      </div>
      <div style={{ position: "absolute", right: 110, top: 520, textAlign: "right", ...display(120), opacity: you, transform: `translateX(${(1 - you) * 300}px)` }}>
        You run your
        <br />
        business<span style={{ color: C.paper, WebkitTextStroke: `4px ${C.ink}` }}>.</span>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 9: end card (56.65 → end) ============

const T9 = 56.65;
const at9 = (s: number) => sec(s - T9);

export const SceneEnd: React.FC = () => {
  const f = useCurrentFrame();
  const slam = popIn(f, 0, { damping: 9, stiffness: 200 });
  const cta = popIn(f, at9(57.6), { damping: 10, stiffness: 200 });
  const fadeOut = interpolate(f, [sec(62.5 - T9) - 18, sec(62.5 - T9)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Workbench color={C.signal} dot="rgba(31,36,38,0.14)" />
      <TapeBand y={40} rotate={-2} speed={5} height={58} />
      <TapeBand y={H - 110} rotate={2} speed={-5} height={58} />
      <div style={{ position: "absolute", width: W, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 46, transform: `translateY(-50%) scale(${interpolate(slam, [0, 1], [1.8, 1])})` }}>
        <div style={{ transform: `rotate(${(1 - slam) * 90}deg)` }}>
          <LogoMark size={210} accent={C.paper} />
        </div>
        <Wordmark size={260} at={2} dot={C.paper} />
      </div>
      <div style={{ position: "absolute", width: W, top: 560, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${cta}) rotate(-2deg)`, background: C.ink, color: C.paper, borderRadius: 999, padding: "28px 60px", display: "flex", alignItems: "center", gap: 24, boxShadow: `10px 10px 0 ${C.paper}`, border: `6px solid ${C.ink}` }}>
          <span style={display(66, { color: C.paper })}>Get your free preview</span>
          <span style={{ ...display(66, { color: C.signal }), transform: `translateX(${Math.sin(f / 5) * 8}px)` }}>→</span>
        </div>
      </div>
      <div style={{ position: "absolute", width: W, top: 760, textAlign: "center", ...mono(38), opacity: ease(f, at9(58.4), 10) }}>
        handled.vercel.app
      </div>
      <div style={{ position: "absolute", width: W, top: 820, display: "flex", justifyContent: "center", gap: 18, opacity: ease(f, at9(58.9), 10) }}>
        {["Websites", "Booking & ordering", "Automations", "Metro Manila"].map((t) => (
          <span key={t} style={{ ...mono(22), background: C.paper, padding: "8px 16px", borderRadius: 12, border: `4px solid ${C.ink}` }}>
            {t}
          </span>
        ))}
      </div>
      {/* spinning sticker */}
      <div style={{ position: "absolute", left: 1560, top: 130, width: 220, height: 220, transform: `scale(${popIn(f, at9(58.04), { damping: 7 })}) rotate(${f * 1.2}deg)` }}>
        <svg viewBox="0 0 200 200" width={220} height={220}>
          <circle cx="100" cy="100" r="92" fill={C.paper} stroke={C.ink} strokeWidth={6} />
          <defs><path id="circ" d="M100 100 m-68 0 a68 68 0 1 1 136 0 a68 68 0 1 1 -136 0" /></defs>
          <text style={{ fontFamily: F.mono, fontWeight: 600, fontSize: 21, letterSpacing: 4.4 }} fill={C.ink}>
            <textPath href="#circ">SEE IT BEFORE YOU PAY ✦ </textPath>
          </text>
          <text x="100" y="116" textAnchor="middle" style={{ fontFamily: F.display, fontWeight: 800, fontSize: 48 }} fill={C.ink}>₱0</text>
        </svg>
      </div>
      <AbsoluteFill style={{ background: C.ink, opacity: fadeOut }} />
    </AbsoluteFill>
  );
};
