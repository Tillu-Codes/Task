"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import VenomButton from "./VenomButton";
import manImg from "../../assets/images/hero3dlogo.png";

// Inter (variable 400-600) and Newsreader (opsz 72; roman 500, italic 400).
// Loaded from Google Fonts instead of inlined base64 to keep the bundle small.
const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400..600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=swap');
`;

const IMG: { man: any; m: string; n: string; h: string; } = {
  man: manImg,
  m: "https://randomuser.me/api/portraits/men/32.jpg",
  n: "https://randomuser.me/api/portraits/women/44.jpg",
  h: "https://randomuser.me/api/portraits/men/75.jpg",
};

const CARD_AVATARS = [
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/12.jpg",
  "https://randomuser.me/api/portraits/women/22.jpg",
];

const TRUST_AVATARS = [
  "https://randomuser.me/api/portraits/women/45.jpg",
  "https://randomuser.me/api/portraits/men/54.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/76.jpg",
];

// The design is a fixed 1440x810 stage that always scales to the section WIDTH, so the
// homepage fills the screen edge to edge with no side bands and no scrolling. The stage is
// centred vertically when the viewport is taller than the scaled stage (--oh-y).
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:100vh;height:100svh;overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:810px;transform:translate(var(--oh-x,0px),var(--oh-y,0px)) scale(var(--oh-s,1));transform-origin:0 0;font-family:"Inter",Inter,system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* nav */
.oh .logo{left:84px;top:30px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:28px}
.oh .logo sup{font-size:10px;font-weight:500;vertical-align:top;position:relative;top:-1px;margin-left:1px;line-height:inherit}
.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}

/* headline */
.oh .h1{left:0;right:0;top:64px;text-align:center;font-family:"Newsreader",Newsreader,serif;color:#121212}
.oh .h1 .l1{display:block;font-weight:500;font-size:93px;line-height:80px;font-variation-settings:'opsz' 72;letter-spacing:-.077em;word-spacing:.09em;transform:translateX(-4px) scaleX(.935)}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:89.8px;line-height:80px;font-variation-settings:'opsz' 72;letter-spacing:-.072em;word-spacing:.09em;transform:translateX(2px) scaleX(.987)}
/* liquid-metal login CTA: the WebGL canvas is portalled to <body>, so the button must stay outside
   the transformed .oh-stage (a transform would trap the label's mix-blend-mode in its own context). */
.oh .oh-venom{display:inline-flex;align-items:center;justify-content:center;font-family:"Inter",Inter,system-ui,sans-serif;font-weight:500;line-height:1;white-space:nowrap}
.oh .oh-venom .venom-label{display:inline-flex;align-items:center;justify-content:center;gap:inherit;color:#fff}
.oh .oh-venom svg{width:calc(12px * var(--oh-s,1));height:calc(12px * var(--oh-s,1));flex:0 0 auto;color:#fff}

/* centre: the head in its orbit of cards */
.oh .scene{left:0;top:0;width:1440px;height:810px;perspective:1980px;perspective-origin:720px 560px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
/* hero3dlogo.png is a 2048x2048 square: keep it square so it is never squashed. */
.oh .man{position:absolute;left:424px;top:212px;width:592px;height:592px;max-width:none;object-fit:contain;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:720px;top:517px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,#2c2c2c,#8d8d8d 65%,#d9d9d7)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19.5px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:810px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#8f8d88;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:106px;top:258px;width:201px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:310px;width:187px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20px;font-weight:500;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13.5px;line-height:17px;color:#8c8b88;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:83px;font-size:17.5px;line-height:20.5px}.oh .cardL p{left:31px;top:128px}
.oh .cardR h4{left:27px;top:81px;font-size:17.5px;line-height:20.5px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#ccc center/cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px;filter:grayscale(.25)}
.oh .stack i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:300;color:#222;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc;filter:none}

/* badge */
.oh .badge{left:1248px;top:98px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:"Inter",Inter,sans-serif;font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners — anchored to the safe design line, but dropping to the true bottom on taller screens */
.oh .tl-line{left:84px;top:max(580px,calc(var(--oh-h,810px) - 140px));width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:max(596px,calc(var(--oh-h,810px) - 124px));font-size:15.5px;line-height:19.5px;color:#8b8a87;letter-spacing:-.01em}
.oh .avs{left:84px;top:max(646px,calc(var(--oh-h,810px) - 68px));display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-8px;filter:grayscale(.2)}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7;filter:none}
.oh .br-star{left:1271px;top:max(592px,calc(var(--oh-h,810px) - 140px));width:22px;height:24px}
.oh .br-line{left:1224px;top:max(635px,calc(var(--oh-h,810px) - 100px));width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:max(631px,calc(var(--oh-h,810px) - 104px));font-size:16.2px;line-height:18.5px;color:#8b8a87;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

/* screenshots and ?still: show the settled design */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const CHAT =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

type Panel = [number, number, number, number, string, any?];
// [angle, arc, y, height, kind, extra]
const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", ["ic-g", "Focus", "Deep work, bigger results.", "h"]],
  [-4.9, 29.2, 102, 74.5, "card", ["ic-p", "Ideas", "Capture everything."]],
  [47.3, 38.9, 43.6, 74.1, "card", ["ic-o", "Plan", "Turn ideas into action."]],
  [-41.5, 29.6, 86.4, 89.7, "tile", "m"],
  [44.3, 29, 157.6, 75.6, "tile", "n"],
  [-103.8, 24, -30, 92, "card", ["ic-b", "Notes", "Jot it down."]],
  [112.6, 20.8, -22, 90, "drk"],
  [-105.2, 21, 90.9, 73, "tile", "h"],
  [-127.3, 16, 72.5, 78, "glass"],
  [115.5, 25, 120, 70, "card", ["ic-k", "Goals", "Track progress."]],
  [150, 22, -30, 92, "card", ["ic-t", "Calm", "Breathe, reset."]],
  [178, 26, 70, 84, "tile", "m"],
  [-150, 22, -25, 100, "glass"],
  [-175, 18, 150, 50, "glass"],
];

function inner(k: string, x: any, W: string, H: number) {
  if (k === "card") {
    const hz = x[3]
      ? "background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(" +
      IMG.h +
      ") center/cover;"
      : "";
    return (
      '<div class="pn glass" style="width:' +
      W +
      "px;height:" +
      H +
      "px;" +
      hz +
      '"><div class="ct"><i class="' +
      x[0] +
      '">' +
      CHAT +
      '</i><b style="top:' +
      (H / 2 - 21) +
      'px">' +
      x[1] +
      '</b><small style="top:' +
      (H / 2 + 4) +
      'px">' +
      x[2] +
      "</small></div></div>"
    );
  }
  if (k === "tile")
    return (
      '<div class="pn tile" style="width:' +
      W +
      "px;height:" +
      H +
      "px;background-image:url(" +
      IMG[x as keyof typeof IMG] +
      ");background-position:" +
      (x === "n" ? "70% 100%" : "50% 40%") +
      '"></div>'
    );
  return '<div class="pn ' + k + '" style="width:' + W + "px;height:" + H + 'px"></div>';
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export interface OrbitHeroProps {
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  primaryCta?: string;
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  className?: string;
  /** Fired when the user asks to log in / sign in. */
  onSignIn?: () => void;
  /** Unmounts the liquid-metal CTA (used while the login panel is open). */
  ctaHidden?: boolean;
}

const DEFAULTS = {
  brand: "DEVCATALYST",
  titleLine1: "Come to Learn!",
  titleLine2: "Leave to Serve.",
  primaryCta: "Get started free",
  ringSeconds: 46,
};

// Static preview mode (used for screenshots): settle every entrance animation.
const STILL_MODE = typeof window !== "undefined" && /[?&]still/.test(window.location.search);

function DesktopHero({
  brand = DEFAULTS.brand,
  titleLine1 = DEFAULTS.titleLine1,
  titleLine2 = DEFAULTS.titleLine2,
  primaryCta = DEFAULTS.primaryCta,
  ringSeconds = DEFAULTS.ringSeconds,
  className,
  onSignIn,
  ctaHidden = false,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Fill the section's WIDTH so the page is edge-to-edge with no blank side bands.
  // The 1440-wide stage keeps its proportions; on very wide/shallow screens the scale
  // is capped by height so the emblem is never cropped (the stage is centred instead).
  // --oh-h is the viewport height in stage units (capped at 900) so the corner details
  // can sit at the true bottom edge on taller screens; on shorter screens they stay
  // above the fold.
  useLayoutEffect(() => {
    const el = root.current!;
    const apply = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const s = Math.min(w / 1440, h / 712);
      const vh = h / s;
      const sh = Math.min(Math.max(vh, 810), 900);
      el.style.setProperty("--oh-s", String(s));
      el.style.setProperty("--oh-h", Math.min(vh, 900) + "px");
      el.style.setProperty("--oh-x", Math.max(0, (w - 1440 * s) / 2) + "px");
      el.style.setProperty("--oh-y", Math.max(0, (h - sh * s) / 2) + "px");
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, []);

  // A ring of curved glass panels around the head. Each panel is cut into thin vertical strips placed on a
  // cylinder (R), so it bends. The ring is tilted (pitch/roll on .orb) and seen from below.
  useLayoutEffect(() => {
    const rootEl = root.current!;
    const spin = spinRef.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search)) rootEl.classList.add("still");
    const R = 282;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText =
      "width:" +
      2 * (R + 3) +
      "px;height:" +
      2 * (R + 3) +
      "px;left:" +
      -(R + 3) +
      "px;top:" +
      -(R + 3) +
      "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = P.map((p) => {
      const phi = p[0],
        arc = p[1],
        y = p[2],
        H = p[3],
        k = p[4],
        n = Math.ceil(arc / MAXSTEP),
        d = arc / n,
        rad = Math.PI / 180,
        W = R * arc * rad,
        slice = W / n,
        chord = 2 * R * Math.sin((d * rad) / 2) + 1.2,
        el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html +=
          '<div class="st" style="width:' +
          chord.toFixed(2) +
          "px;height:" +
          H +
          "px;left:" +
          (-chord / 2).toFixed(2) +
          "px;top:" +
          (y - H / 2) +
          "px;transform:rotateY(" +
          a.toFixed(3) +
          "deg) translateZ(" +
          (R * Math.cos((d * rad) / 2)).toFixed(2) +
          'px)"><div style="position:absolute;top:0;left:' +
          (-(i * slice) - (chord - slice) / 2).toFixed(2) +
          'px">' +
          inner(k, p[5], W.toFixed(1), H) +
          "</div></div>";
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{FONTS + CSS}</style>
      <div className="oh-stage">
        <a className="abs logo in-nav">
          {brand}
          <sup>°</sup>
        </a>
        <h1 className="abs h1">
          <span className="l1">{titleLine1}</span>
          <span className="l2">{titleLine2}</span>
        </h1>
        <svg className="abs lines" viewBox="0 0 1440 810">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M311 455C311 515 360 570 540 594" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1130 440C1128 505 1080 565 930 590" />
          <path className="pulse" d="M311 455C311 515 360 570 540 594" />
          <path className="pulse r" d="M1130 440C1128 505 1080 565 930 590" />
        </svg>
        <div className="abs scene">
          <div className="world">
            <img className="man" src={IMG.man} alt="" />
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        <div className="card cardL">
          <div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
            <span className="wave">
              <b />
              <b />
              <b />
              <b />
              <b />
            </span>
            <h4>
              Turn thoughts
              <br />
              into progress.
            </h4>
            <p>
              Capture, organise and
              <br />
              do more.
            </p>
          </div>
        </div>
        <div className="card cardR">
          <div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
            <span className="stack">
              {CARD_AVATARS.map((a) => (
                <i key={a} style={{ backgroundImage: `url(${a})` }} />
              ))}
              <i className="plus">+</i>
            </span>
            <h4>
              Ideas, anytime,
              <br />
              anywhere.
            </h4>
            <p>
              Sync across all
              <br />
              your devices.
            </p>
          </div>
        </div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90">
            <defs>
              <path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
            </defs>
            <text>
              <textPath href="#oh-circ" startOffset="0" textLength="222">
                A MORE FOCUSED YOU • EVERYDAY —
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" />
          </svg>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner">
          Trusted by 50,000+
          <br />
          creators worldwide.
        </p>
        <div className="abs avs">
          {TRUST_AVATARS.map((a) => (
            <i key={a} style={{ backgroundImage: `url(${a})` }} />
          ))}
          <i className="plus">+</i>
        </div>

        <svg className="abs br-star" viewBox="-11 -12 22 24">
          <path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414" />
        </svg>
        <span className="abs br-line corner" />
        <p className="abs calm corner">
          Less chaos.
          <br />
          More clarity.
        </p>
      </div>

      {!ctaHidden && (
        <VenomButton
          className="oh-venom"
          flood={true}
          onClick={() => onSignIn?.()}
          style={{
            position: "absolute",
            left: "calc(var(--oh-x, 0px) + 630px * var(--oh-s, 1))",
            top: "calc(var(--oh-y, 0px) + 244px * var(--oh-s, 1))",
            width: "calc(180px * var(--oh-s, 1))",
            height: "calc(48px * var(--oh-s, 1))",
            borderRadius: "calc(24px * var(--oh-s, 1))",
            fontSize: "calc(15.5px * var(--oh-s, 1))",
            letterSpacing: "-.015em",
            fontWeight: 500,
            gap: "calc(10px * var(--oh-s, 1))",
          }}
        >
          {primaryCta}
          <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
        </VenomButton>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- mobile */

const MCSS = `
.ohm{position:relative;min-height:100vh;min-height:100svh;display:flex;flex-direction:column;overflow:hidden;background:#fbfaf7;padding:18px 20px calc(22px + env(safe-area-inset-bottom));font-family:"Inter",Inter,system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal}
.ohm *{box-sizing:border-box;margin:0;padding:0}
.ohm button{font-family:inherit}

.ohm-top{display:flex;align-items:center;justify-content:space-between;animation:ohm-drop .7s cubic-bezier(.2,.8,.2,1) .05s both}
.ohm-logo{font-size:19px;font-weight:600;letter-spacing:-.035em;line-height:24px}
.ohm-logo sup{font-size:8px;font-weight:500;position:relative;top:-7px;margin-left:1px}

.ohm-head{margin-top:clamp(16px,4.5vw,30px);text-align:center}
.ohm h1{font-family:"Newsreader",serif;color:#121212;font-weight:500;font-size:clamp(38px,11.4vw,56px);line-height:.98;letter-spacing:-.045em;font-variation-settings:'opsz' 72;animation:ohm-rise .9s cubic-bezier(.2,.8,.2,1) .15s both}
.ohm h1 span{display:block}
.ohm h1 em{display:block;font-style:italic;font-weight:400;letter-spacing:-.04em;animation:ohm-rise .9s cubic-bezier(.2,.8,.2,1) .28s both}
.ohm-cta{display:flex;gap:9px;justify-content:center;margin-top:22px}
/* the CTA (and every ancestor) must stay free of transform/opacity/filter, otherwise the label's
   mix-blend-mode is trapped in its own stacking context and stops inverting over the cream page */
.ohm .ohm-venom{display:inline-flex;align-items:center;justify-content:center;font-family:"Inter",Inter,system-ui,sans-serif;font-weight:500;line-height:1;white-space:nowrap}
.ohm .ohm-venom .venom-label{display:inline-flex;align-items:center;justify-content:center;gap:inherit;color:#fff}
.ohm .ohm-venom svg{width:12px;height:12px;flex:0 0 auto;color:#fff}

.ohm-visual{position:relative;flex:1 1 auto;min-height:clamp(200px,30vh,330px);margin-top:6px;display:flex;align-items:flex-end;justify-content:center;animation:ohm-face 1.1s ease .3s both}
.ohm-orbit{position:absolute;left:50%;bottom:16%;width:min(84vw,320px);aspect-ratio:1/1;transform:translateX(-50%) rotateX(74deg);border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.14);pointer-events:none}
.ohm-head-img{position:relative;width:min(80%,350px);height:auto;margin-bottom:-2px;filter:drop-shadow(0 22px 28px rgba(60,50,30,.16));animation:ohm-head 1.4s cubic-bezier(.2,.8,.2,1) .3s both}
.ohm-mini{position:absolute;left:-4px;top:2%;width:146px;padding:12px 13px 13px;border-radius:17px;background:#fdfdfc;box-shadow:0 0 0 1px rgba(0,0,0,.045),0 18px 30px -20px rgba(40,35,25,.42);transform:rotate(-6deg);animation:ohm-popL 1s cubic-bezier(.2,1.2,.4,1) .7s both}
.ohm-mini .wave{display:inline-flex;align-items:center;justify-content:center;gap:2px;width:26px;height:26px;border-radius:50%;background:#f0efec;margin-bottom:8px}
.ohm-mini .wave b{width:1.8px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.ohm-mini .wave b:nth-child(1){height:4px;animation-delay:-.2s}.ohm-mini .wave b:nth-child(2){height:9px;animation-delay:-.5s}.ohm-mini .wave b:nth-child(3){height:13px;animation-delay:-.1s}.ohm-mini .wave b:nth-child(4){height:9px;animation-delay:-.7s}.ohm-mini .wave b:nth-child(5){height:4px;animation-delay:-.35s}
.ohm-mini b{display:block;font-size:13px;line-height:15.5px;font-weight:500;letter-spacing:-.022em;color:#151515}
.ohm-mini small{display:block;margin-top:5px;font-size:10.5px;line-height:13px;color:#8c8b88;letter-spacing:-.01em}
.ohm-badge{position:absolute;right:-3px;top:4%;width:66px;height:66px;animation:ohm-pop .9s cubic-bezier(.2,1.3,.4,1) .8s both}
.ohm-badge svg.orb{width:66px;height:66px;animation:oh-spin 22s linear infinite}
.ohm-badge text{font-family:"Inter",Inter,sans-serif;font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.ohm-badge .star{position:absolute;left:22.5px;top:22.5px;width:21px;height:21px;animation:oh-twinkle 4s ease-in-out 2s infinite}

.ohm-trust{display:flex;align-items:center;justify-content:center;gap:11px;padding-top:12px;animation:ohm-rise 1s cubic-bezier(.2,.8,.2,1) .9s both}
.ohm-avs{display:flex;flex:0 0 auto}
.ohm-avs i{width:26px;height:26px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2px #fbfaf7;margin-right:-7px;filter:grayscale(.2)}
.ohm-avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:14px;font-weight:300;color:#1d1d1d;box-shadow:0 0 0 2px #fbfaf7;filter:none}
.ohm-trust p{font-size:12px;line-height:15.5px;color:#8b8a87;letter-spacing:-.01em;max-width:150px}

/* screenshots and ?still: show the settled design */
.ohm.still *{animation:none!important}

@keyframes ohm-drop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@keyframes ohm-rise{from{opacity:0;translate:0 14px;filter:blur(8px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes ohm-head{from{opacity:0;transform:translateY(50px) scale(.96);filter:blur(10px) drop-shadow(0 22px 28px rgba(60,50,30,.16))}to{opacity:1;transform:none;filter:drop-shadow(0 22px 28px rgba(60,50,30,.16))}}
@keyframes ohm-face{from{opacity:0}to{opacity:1}}
@keyframes ohm-popL{from{opacity:0;transform:rotate(-14deg) translate(-20px,14px) scale(.88)}to{opacity:1;transform:rotate(-6deg)}}
@keyframes ohm-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}

/* very small phones */
@media (max-height:680px){
  .ohm-head{margin-top:10px}
  .ohm h1{font-size:clamp(32px,10.4vw,46px)}
  .ohm-cta{margin-top:14px}
  .ohm-visual{min-height:170px}
  .ohm-trust{padding-top:8px}
}
@media (max-width:350px){
  .ohm{padding-left:16px;padding-right:16px}
  .ohm-mini{width:132px;padding:10px 11px 11px}
}
`;

function MobileHero({
  brand = DEFAULTS.brand,
  titleLine1 = DEFAULTS.titleLine1,
  titleLine2 = DEFAULTS.titleLine2,
  primaryCta = DEFAULTS.primaryCta,
  onSignIn,
  ctaHidden = false,
}: OrbitHeroProps) {
  return (
    <section className={"ohm" + (STILL_MODE ? " still" : "")}>
      <style>{FONTS + MCSS}</style>

      <div className="ohm-top">
        <span className="ohm-logo">
          {brand}
          <sup>°</sup>
        </span>
      </div>

      <div className="ohm-head">
        <h1>
          <span>{titleLine1}</span>
          <em>{titleLine2}</em>
        </h1>
        <div className="ohm-cta">
          {!ctaHidden && (
            <VenomButton
              className="ohm-venom"
              flood={true}
              onClick={() => onSignIn?.()}
              style={{
                width: 220,
                height: 46,
                borderRadius: 23,
                fontSize: 14.5,
                letterSpacing: "-.01em",
                fontWeight: 500,
                gap: 8,
              }}
            >
              {primaryCta}
              <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
            </VenomButton>
          )}
        </div>
      </div>

      <div className="ohm-visual">
        <span className="ohm-orbit" />
        <div className="ohm-mini">
          <span className="wave">
            <b />
            <b />
            <b />
            <b />
            <b />
          </span>
          <b>
            Turn thoughts
            <br />
            into progress.
          </b>
          <small>Capture, organise and do more.</small>
        </div>
        <img className="ohm-head-img" src={IMG.man} alt="" />
        <div className="ohm-badge">
          <svg className="orb" viewBox="0 0 90 90">
            <defs>
              <path id="oh-circ-m" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
            </defs>
            <text>
              <textPath href="#oh-circ-m" startOffset="0" textLength="222">
                A MORE FOCUSED YOU • EVERYDAY —
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" />
          </svg>
        </div>
      </div>

      <div className="ohm-trust">
        <div className="ohm-avs">
          {TRUST_AVATARS.slice(0, 3).map((a) => (
            <i key={a} style={{ backgroundImage: `url(${a})` }} />
          ))}
          <i className="plus">+</i>
        </div>
        <p>
          Trusted by 50,000+
          <br />
          creators worldwide.
        </p>
      </div>
    </section>
  );
}

function useIsMobile(query = "(max-width: 900px)") {
  const [match, setMatch] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatch(mql.matches);
    on();
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return match;
}

export function OrbitHero(props: OrbitHeroProps) {
  const isMobile = useIsMobile();
  const merged: OrbitHeroProps = { ...DEFAULTS, ...props };
  return isMobile ? <MobileHero {...merged} /> : <DesktopHero {...merged} />;
}

export default OrbitHero;
