import  { useState, useEffect, useRef } from 'react';

/*
  --- CUSTOM REVEAL COMPONENT ---
  This wraps any content and uses the IntersectionObserver to detect
  when it enters the screen, triggering the smooth slide-up animation.
*/
const Reveal = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Stop observing once revealed
        }
      },
      { threshold: 0.15 } // Triggers when 15% of the element is visible
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------
   GLOBAL KEYFRAMES
   Tailwind has no built-in utilities for 3D transforms or the custom
   timelines below, so they live in one injected stylesheet.
------------------------------------------------------------------ */
const Styles = () => (
  <style>{`
    /* ---------- 3D ROBOT ---------- */
    @keyframes rbFloat {
      0%, 100% { transform: translateY(0px); }
      50%      { transform: translateY(-8px); }
    }
    @keyframes rbShadow {
      0%, 100% { transform: translateX(-50%) scaleX(1);    opacity: .35; }
      50%      { transform: translateX(-50%) scaleX(0.82); opacity: .18; }
    }
    /* opacity only — the eyes carry an inline 3D transform that an
       animated transform would clobber */
    @keyframes rbBlink {
      0%, 92%, 100% { opacity: 1; }
      95%           { opacity: .12; }
    }
    /* Arm pivots rotate about the shoulder; the hand adds a counter-
       oscillation so the wave reads as a wrist flick, not a stiff swing. */
    @keyframes rbWave {
      0%, 50%   { transform: rotateZ(-6deg); }
      57%       { transform: rotateZ(-148deg); }
      63%       { transform: rotateZ(-124deg); }
      69%       { transform: rotateZ(-156deg); }
      75%       { transform: rotateZ(-124deg); }
      81%       { transform: rotateZ(-156deg); }
      87%       { transform: rotateZ(-138deg); }
      95%, 100% { transform: rotateZ(-6deg); }
    }
    @keyframes rbHand {
      0%, 52%   { transform: rotateZ(0deg); }
      60%       { transform: rotateZ(16deg); }
      66%       { transform: rotateZ(-16deg); }
      72%       { transform: rotateZ(16deg); }
      78%       { transform: rotateZ(-16deg); }
      84%       { transform: rotateZ(16deg); }
      92%, 100% { transform: rotateZ(0deg); }
    }
    @keyframes rbArmIdle {
      0%, 100% { transform: rotateZ(6deg); }
      50%      { transform: rotateZ(11deg); }
    }
    .rb-stage   { perspective: 620px; }
    .rb-float   { animation: rbFloat 3.4s ease-in-out infinite; transform-style: preserve-3d; }
    /* fixed three-quarter pose — enough yaw to show the box depth,
       shallow enough to keep the face readable */
    .rb-pose    { transform: rotateX(-8deg) rotateY(-18deg) scale(1.3); transform-style: preserve-3d;
                  transition: transform .8s cubic-bezier(.2,.7,.3,1); }
    .rb-part    { transform-style: preserve-3d; }
    /* the hairline keeps limb edges legible against a near-black page */
    .rb-face    { position: absolute; left: 50%; top: 50%;
                  box-shadow: inset 0 0 0 1px rgba(255,255,255,.07);
                  transition: box-shadow .5s ease, background-color .5s ease, filter .5s ease; }
    .rb-eye     { animation: rbBlink 4s ease-in-out infinite; }
    .rb-wave    { animation: rbWave 5s ease-in-out infinite; transform-style: preserve-3d; }
    .rb-hand    { animation: rbHand 5s ease-in-out infinite; transform-style: preserve-3d; }
    .rb-armidle { animation: rbArmIdle 5s ease-in-out infinite; transform-style: preserve-3d; }
    .rb-wrap:hover .rb-pose  { transform: rotateX(-3deg) rotateY(0deg) scale(1.36); }
    .rb-wrap:hover .rb-wave,
    .rb-wrap:hover .rb-hand  { animation-duration: 2.2s; }
    /* brightness() rather than overriding colour + shadow: each light
       keeps its own hue and glow radius instead of every one blowing out
       to the same wash and bleeding into its neighbour */
    .rb-wrap:hover .rb-glow  { filter: brightness(1.35); }

    /* ---------- SHARED CAPTION CYCLE (6s loop, 3 steps) ---------- */
    @keyframes capCycle {
      0%          { opacity: 0; transform: translateY(4px); }
      3%, 28%     { opacity: 1; transform: translateY(0); }
      33%, 100%   { opacity: 0; transform: translateY(-4px); }
    }
    .cap { animation: capCycle 6s ease-in-out infinite; }

    /* ---------- PROJECT 1: GRID CONVERTER ---------- */
    @keyframes gcRow {
      0%        { opacity: 0; transform: translateX(-26px); }
      7%, 38%   { opacity: 1; transform: translateX(0); }
      48%       { opacity: 0; transform: translateX(26px) scale(.92); }
      100%      { opacity: 0; transform: translateX(-26px); }
    }
    @keyframes gcCell {
      0%, 44%   { opacity: 0; transform: scale(.35); }
      52%       { opacity: 1; transform: scale(1.12); }
      58%, 86%  { opacity: 1; transform: scale(1); }
      94%, 100% { opacity: 0; transform: scale(.92); }
    }
    @keyframes gcFlow {
      0%, 100%  { opacity: .2; transform: translateX(-4px); }
      45%       { opacity: 1; transform: translateX(4px); }
    }
    /* pixel values: the scan bar is 4px tall inside a 48px window,
       so percentage translateY would barely move it */
    @keyframes gcScan {
      0%, 28%    { opacity: 0; transform: translateY(0px); }
      32%        { opacity: 1; transform: translateY(0px); }
      56%        { opacity: 1; transform: translateY(44px); }
      62%, 100%  { opacity: 0; transform: translateY(44px); }
    }
    .gc-row  { animation: gcRow 6s ease-in-out infinite; }
    .gc-cell { animation: gcCell 6s ease-in-out infinite; }
    .gc-flow { animation: gcFlow 6s ease-in-out infinite; }
    .gc-scan { animation: gcScan 6s ease-in-out infinite; }

    /* ---------- PROJECT 2: JSON FORMATTER ---------- */
    @keyframes jfMin {
      0%        { opacity: 0; transform: scale(.96); }
      6%, 26%   { opacity: 1; transform: scale(1); filter: blur(0px); }
      34%       { opacity: 0; transform: scale(1.04); filter: blur(5px); }
      100%      { opacity: 0; }
    }
    @keyframes jfLine {
      0%, 34%   { opacity: 0; transform: translateY(7px); }
      42%, 86%  { opacity: 1; transform: translateY(0); }
      93%, 100% { opacity: 0; transform: translateY(-5px); }
    }
    @keyframes jfBadge {
      0%, 66%   { opacity: 0; transform: scale(.7); }
      73%       { opacity: 1; transform: scale(1.15); }
      78%, 88%  { opacity: 1; transform: scale(1); }
      95%, 100% { opacity: 0; transform: scale(.9); }
    }
    @keyframes jfCaret {
      0%, 49%   { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .jf-min   { animation: jfMin 6s ease-in-out infinite; }
    .jf-line  { animation: jfLine 6s ease-out infinite; }
    .jf-badge { animation: jfBadge 6s ease-out infinite; }
    .jf-caret { animation: jfCaret 1s steps(1) infinite; }

    /* ---------- PROJECT 3: GAMESDOM ---------- */
    @keyframes gdTile {
      0%        { opacity: 0; transform: scale(.82); }
      8%, 44%   { opacity: 1; transform: scale(1); }
      54%, 88%  { opacity: 0; transform: scale(.9); }
      100%      { opacity: 0; transform: scale(.82); }
    }
    @keyframes gdKeep {
      0%        { opacity: 0; transform: scale(.82); }
      8%, 44%   { opacity: 1; transform: scale(1); }
      56%, 86%  { opacity: 1; transform: scale(1.08); }
      94%, 100% { opacity: 0; transform: scale(.95); }
    }
    @keyframes gdPlaceholder { 0%, 26% { opacity: 1; } 32%, 100% { opacity: 0; } }
    @keyframes gdQuery       { 0%, 28% { opacity: 0; } 34%, 88% { opacity: 1; } 94%, 100% { opacity: 0; } }
    .gd-tile        { animation: gdTile 6s ease-in-out infinite; }
    .gd-keep        { animation: gdKeep 6s ease-in-out infinite; }
    .gd-placeholder { animation: gdPlaceholder 6s ease-in-out infinite; }
    .gd-query       { animation: gdQuery 6s ease-in-out infinite; }

    /* ---------- CLIENT PROJECT: ENOSH ENGINEERING ---------- */
    @keyframes enSend {
      0%, 14%   { transform: scale(1); box-shadow: 0 0 0 0 rgba(16,185,129,0); }
      20%       { transform: scale(.92); box-shadow: 0 0 0 4px rgba(16,185,129,.35); }
      28%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(16,185,129,0); }
    }
    .en-send { animation: enSend 6s ease-in-out infinite; }

    /* ---------- LAYOUT (kept in CSS, not Tailwind) ----------
       These carry media queries, which inline styles can't express — and
       this project's Tailwind build has been dropping some spacing/width
       utilities, so classes here are the reliable route. */
    .rb-wrap  { top: -132px; right: 10%; }
    .exp-row  { gap: 48px; padding-top: 48px; padding-bottom: 64px; }
    .exp-date { width: 200px; flex-shrink: 0; padding-top: 10px; }

    /* ---------- NAV ---------- */
    html { scroll-behavior: smooth; }
    /* sections land below the fixed bar instead of under it */
    section[id] { scroll-margin-top: 72px; }
    .nav-bar   { height: 64px; padding: 0 24px; border-bottom: 1px solid transparent;
                 transition: background-color .4s ease, border-color .4s ease; }
    .nav-bar.is-scrolled { background-color: rgba(11,15,14,.8); border-color: #1c2321;
                           backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    .nav-links { gap: 32px; }

    /* ---------- BRAND ----------
       Same green-black and emerald as the logo, Gumroad and YouTube art. */
    .site      { background-color: #0b0f0e; min-height: 100svh; }
    .site-glow { background:
                   radial-gradient(60% 45% at 50% -5%, rgba(16,185,129,.13), transparent 70%),
                   radial-gradient(40% 35% at 100% 100%, rgba(16,185,129,.06), transparent 70%); }

    /* ---------- PAGE LAYOUT ---------- */
    .page-wrap { max-width: 1120px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
    .page-top  { padding-top: 148px; padding-bottom: 120px; }

    /* ---------- BUTTONS ---------- */
    .btn       { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px;
                 padding: 9px 18px; font-size: 14px; font-weight: 600; white-space: nowrap;
                 border: 1px solid transparent; transition: background-color .2s, border-color .2s, color .2s; }
    .btn-solid { background: #10b981; color: #04130d; }
    .btn-solid:hover { background: #34d399; }
    .btn-ghost { border-color: #27272a; color: #e4e4e7; }
    .btn-ghost:hover { border-color: rgba(16,185,129,.6); color: #6ee7b7; }
    .btn-lg    { padding: 13px 24px; font-size: 15px; }
    .btn-sm    { padding: 6px 14px; font-size: 12px; }

    /* ---------- HOME / STORE ---------- */
    .home-hero     { padding-top: 168px; padding-bottom: 48px; }
    .store-section { padding-top: 96px; }
    .store-grid    { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 40px; }
    .store-card    { height: 100%; display: flex; flex-direction: column; border-radius: 18px; overflow: hidden;
                     border: 1px solid #1f2523; background: rgba(20,26,24,.6); transition: border-color .3s, transform .3s; }
    .store-card:hover { border-color: rgba(16,185,129,.45); transform: translateY(-3px); }
    .store-shot    { display: block; aspect-ratio: 16 / 9; overflow: hidden; background: #111715; }
    .store-shot img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
    .store-card:hover .store-shot img { transform: scale(1.03); }
    .store-body    { display: flex; flex-direction: column; gap: 10px; padding: 22px 24px 24px; flex: 1; }
    .store-head    { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .store-price   { padding: 3px 10px; border-radius: 999px; color: #e4e4e7; background: #1c2321; }
    .store-price.is-free { color: #04130d; background: #6ee7b7; }
    .store-links   { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px; }
    .store-bundle  { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;
                     margin-top: 28px; padding: 22px 26px; border-radius: 18px;
                     border: 1px solid rgba(16,185,129,.35); background: rgba(16,185,129,.06); transition: border-color .3s; }
    .store-bundle:hover { border-color: rgba(16,185,129,.7); }

    /* ---------- ABOUT ---------- */
    .about-page   { max-width: 880px; }
    .about-head   { display: flex; align-items: center; gap: 24px; }
    .about-avatar { width: 112px; height: 112px; border-radius: 999px; object-fit: cover; flex-shrink: 0;
                    border: 2px solid rgba(16,185,129,.55); box-shadow: 0 0 0 6px rgba(16,185,129,.08); }
    .about-avatar-fallback { display: flex; align-items: center; justify-content: center;
                    background: #10241c; color: #34d399; font-size: 44px; font-weight: 700; }
    .about-block  { margin-top: 64px; }
    .about-roles  { display: flex; flex-direction: column; }
    .about-role   { display: grid; grid-template-columns: 190px 1fr; gap: 24px; padding: 18px 0; border-top: 1px solid #1c2321; }
    .about-role-date { padding-top: 4px; }
    .about-two    { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; margin-top: 56px; }
    .about-chips  { display: flex; flex-wrap: wrap; gap: 8px; }
    .about-chip   { padding: 4px 10px; }
    .about-edu    { display: flex; flex-direction: column; gap: 16px; }

    /* ---------- MOBILE ---------- */
    @media (max-width: 767px) {
      /* Date sits above the role on narrow screens, so a fixed 200px column
         just adds dead space. */
      .exp-date { width: auto; padding-top: 0; }
      .exp-row  { gap: 18px; padding-top: 36px; padding-bottom: 44px; }
      .nav-bar   { padding: 0 16px; }
      .nav-links { gap: 16px; }
      .store-grid { grid-template-columns: 1fr; gap: 22px; }
      .home-hero  { padding-top: 128px; }
      .page-top   { padding-top: 120px; }
      .about-two  { grid-template-columns: 1fr; gap: 40px; }
      .about-role { grid-template-columns: 1fr; gap: 6px; }
      .about-head { gap: 18px; }
      .about-avatar { width: 84px; height: 84px; }
      .about-avatar-fallback { font-size: 34px; }
    }
    /* the Store button is repeated in the hero, so it gives way first */
    @media (max-width: 420px) {
      .nav-store { display: none; }
    }

    @media (max-width: 640px) {
      /* The robot is 160px wide before scaling; at 1.3 on a 375px screen it
         crowds the footer. Smaller scale means the feet land higher, so the
         top offset shifts with it. */
      .rb-wrap { top: -114px; right: 5%; }
      .rb-pose { transform: rotateX(-8deg) rotateY(-18deg) scale(0.92); }
      .rb-wrap:hover .rb-pose { transform: rotateX(-3deg) rotateY(0deg) scale(0.96); }
      /* The tooltip is ~280px of nowrap text centred on the robot — it ran off
         the right edge and caused horizontal scroll. Touch devices can't hover
         it anyway, so it's no loss. */
      .rb-tip { display: none; }
    }

    /* Static, fully legible fallback for reduced-motion users */
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .rb-float, .rb-eye, .rb-wave, .rb-hand, .rb-armidle,
      .gc-row, .gc-cell, .gc-flow, .gc-scan,
      .jf-line, .jf-badge, .jf-caret,
      .gd-tile, .gd-keep, .gd-placeholder, .en-send {
        animation: none !important; opacity: 1 !important; transform: none !important;
      }
      .jf-min, .gd-query { display: none !important; }
      .cap { animation: none !important; opacity: 0 !important; }
      .cap:last-child { opacity: 1 !important; }
    }
  `}</style>
);

/* ------------------------------------------------------------------
   BOX3D — six shaded faces assembled into a real cuboid.
   Every robot limb is one of these. `front` renders 2D children inside
   the front face (flat, so they paint in DOM order) — the only reliable
   way to put a detail on a surface without 3D sorting swallowing it.
------------------------------------------------------------------ */
const Box3D = ({ w, h, d, pos = "", shade = {}, glow = false, front = null }) => {
  const c = {
    front: shade.front || "#34343c",
    back: shade.back || "#202024",
    side: shade.side || "#2a2a31",
    top: shade.top || "#4b4b55",
    bottom: shade.bottom || "#1a1a1e",
  };
  const face = (fw, fh, transform, bg, content = null) => (
    <div
      className={`rb-face ${glow ? "rb-glow" : ""}`}
      style={{
        width: fw,
        height: fh,
        backgroundColor: bg,
        transform: `translate(-50%, -50%) ${transform}`,
      }}
    >
      {content}
    </div>
  );

  return (
    <div
      className="absolute rb-part"
      style={{
        left: "50%",
        top: "50%",
        width: w,
        height: h,
        transform: `translate(-50%, -50%) ${pos}`,
      }}
    >
      {face(w, h, `translateZ(${d / 2}px)`, c.front, front)}
      {face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, c.back)}
      {face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, c.side)}
      {face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, c.side)}
      {face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, c.top)}
      {face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, c.bottom)}
    </div>
  );
};

/* ------------------------------------------------------------------
   ROBOT ARM — a zero-size shoulder pivot holding an upper arm and a
   hand. Rotation lives on the pivot wrappers (never on Box3D itself,
   whose inline transform an animation would overwrite).
------------------------------------------------------------------ */
const RobotArm = ({ x, rest, waving = false }) => (
  <div
    className="absolute rb-part"
    style={{ left: "50%", top: "50%", width: 0, height: 0, transform: `translate3d(${x}px, -7px, 0)` }}
  >
    {/* shoulder joint */}
    <div
      className={`absolute rb-part ${waving ? "rb-wave" : "rb-armidle"}`}
      style={waving ? undefined : { transform: `rotateZ(${rest}deg)` }}
    >
      <Box3D w={7} h={22} d={7} pos="translateY(11px)" />

      {/* wrist joint: static offset outside, rotation inside */}
      <div className="absolute rb-part" style={{ transform: "translateY(22px)" }}>
        <div className={`absolute rb-part ${waving ? "rb-hand" : ""}`}>
          <Box3D w={9} h={7} d={9} pos="translateY(3px)" />
        </div>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------
   ROBOT 3D — the easter egg. Fixed three-quarter pose with an idle
   float, and he waves every few seconds. Hovering turns him to face
   you and lights the emerald bits.
------------------------------------------------------------------ */
const Robot3D = () => {
  const emerald = {
    front: "#10b981",
    back: "#047857",
    side: "#059669",
    top: "#34d399",
    bottom: "#065f46",
  };

  // Head shell is lighter than the body so the face has something to
  // read against.
  const shell = {
    front: "#45454f",
    back: "#232328",
    side: "#36363e",
    top: "#5d5d69",
    bottom: "#1f1f24",
  };

  // Chest light — a 2D child of the torso's front face, not a floating
  // 3D layer, so it can't sort behind the surface it sits on.
  const chestLight = (
    <div
      className="absolute rb-glow"
      style={{
        left: "50%", top: "50%", width: 11, height: 11,
        marginLeft: -5.5, marginTop: -9.5, borderRadius: 999,
        backgroundColor: "#34d399",
        boxShadow: "0 0 8px 1px rgba(52,211,153,.8)",
        transition: "filter .4s ease",
      }}
    />
  );

  return (
    <div className="rb-stage relative" style={{ width: 160, height: 160 }}>
      {/* ground shadow */}
      <div
        className="absolute rounded-full bg-black blur-md"
        style={{
          left: "50%",
          bottom: 24,
          width: 68,
          height: 12,
          animation: "rbShadow 3.4s ease-in-out infinite",
        }}
      />

      <div className="rb-float absolute inset-0">
        <div className="rb-pose absolute inset-0">
          {/* antenna */}
          <Box3D w={3} h={12} d={3} pos="translateY(-47px)" />
          <Box3D w={7} h={7} d={7} pos="translateY(-55px)" shade={emerald} glow />

          {/* head */}
          <Box3D w={36} h={28} d={28} pos="translateY(-28px)" shade={shell} />

          {/* Face — ONE flat plane (no preserve-3d), so the visor and eyes
              paint in DOM order instead of being sorted in 3D. Stacking
              them as separate 3D layers made an eye drop behind the visor. */}
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: 30,
              height: 15,
              transform: "translate(-50%, -50%) translate3d(0px, -28px, 15.5px)",
            }}
          >
            <div
              className="absolute"
              style={{
                left: 1, top: 0, width: 28, height: 15, borderRadius: 6,
                backgroundColor: "#080c0a",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,.9), 0 0 0 1px rgba(52,211,153,.3)",
              }}
            >
              {/* No box-shadow on the eyes: a 6px glow either side of a
                  6px gap overlapped in the middle and read as a bright
                  vertical bar between them. The colour alone is enough. */}
              {[3.5, 17.5].map((left) => (
                <div
                  key={left}
                  className="absolute rb-glow rb-eye"
                  style={{
                    left, top: 4, width: 7, height: 7, borderRadius: 999,
                    backgroundColor: "#6ee7b7",
                    transition: "filter .4s ease",
                  }}
                />
              ))}
            </div>
          </div>

          {/* neck */}
          <Box3D w={10} h={5} d={10} pos="translateY(-11px)" />

          {/* torso, with the chest light painted onto its front face */}
          <Box3D w={32} h={30} d={22} pos="translateY(6px)" front={chestLight} />

          {/* arms — pushed clear of the torso so they read separately */}
          <RobotArm x={-23} rest={6} />
          <RobotArm x={23} rest={-6} waving />

          {/* legs + feet */}
          <Box3D w={9} h={15} d={9} pos="translateX(-8px) translateY(28px)" />
          <Box3D w={9} h={15} d={9} pos="translateX(8px) translateY(28px)" />
          <Box3D w={13} h={4} d={15} pos="translateX(-8px) translateY(37.5px)" />
          <Box3D w={13} h={4} d={15} pos="translateX(8px) translateY(37.5px)" />
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   PROJECT 1 ANIMATION — raw rows in, parsed, matrix out.
------------------------------------------------------------------ */
const GridConverterAnim = () => {
  const rows = ["A1,B1,C1", "A2,B2,C2", "A3,B3,C3"];
  const cells = ["A1", "B1", "C1", "A2", "B2", "C2", "A3", "B3", "C3"];
  const steps = ["01 / INGEST RAW ROWS", "02 / PARSE IN-BROWSER", "03 / RENDER MATRIX"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-3 md:gap-5 md:px-6">
      <div className="flex items-center justify-center gap-2 md:gap-7">
        {/* raw input */}
        <div className="flex flex-col gap-2">
          {rows.map((r, i) => (
            <div
              key={r}
              className="gc-row flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1"
              style={{ animationDelay: `${i * 0.16}s` }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
              <span className="font-mono text-zinc-400" style={{ fontSize: 10 }}>{r}</span>
            </div>
          ))}
        </div>

        {/* parser */}
        <div className="relative flex flex-col items-center">
          <div className="relative h-12 w-8 overflow-hidden rounded-md border border-emerald-500/60 bg-emerald-500/10">
            <div className="gc-scan absolute inset-x-0 h-1 bg-emerald-400" />
          </div>
          <div className="gc-flow mt-2 font-mono text-emerald-400" style={{ fontSize: 11 }}>→</div>
        </div>

        {/* matrix output */}
        <div className="grid grid-cols-3 gap-1.5">
          {cells.map((c, i) => (
            <div
              key={c}
              className="gc-cell flex h-6 w-7 md:h-7 md:w-9 items-center justify-center rounded border border-emerald-500/50 bg-emerald-500/10 font-mono text-emerald-300"
              style={{ animationDelay: `${i * 0.05}s`, fontSize: 9 }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {/* stepped caption */}
      <div className="relative h-4 w-full">
        {steps.map((s, i) => (
          <span
            key={s}
            className="cap absolute inset-x-0 text-center font-mono uppercase tracking-widest text-zinc-500"
            style={{ animationDelay: `${i * 2}s`, fontSize: 9 }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   PROJECT 2 ANIMATION — minified payload, validated, beautified.
------------------------------------------------------------------ */
const JsonFormatterAnim = () => {
  const pretty = [
    { indent: 0, content: <><span className="text-emerald-400">{"{"}</span></> },
    { indent: 1, content: <><span className="text-sky-300">"rows"</span><span className="text-zinc-500">: </span><span className="text-emerald-400">{"["}</span></> },
    { indent: 2, content: <><span className="text-emerald-400">{"{ "}</span><span className="text-sky-300">"id"</span><span className="text-zinc-500">: </span><span className="text-amber-300">1</span><span className="text-zinc-500">, </span><span className="text-sky-300">"cell"</span><span className="text-zinc-500">: </span><span className="text-amber-300">"A1"</span><span className="text-emerald-400">{" }"}</span></> },
    { indent: 1, content: <><span className="text-emerald-400">{"]"}</span><span className="text-zinc-500">,</span></> },
    { indent: 1, content: <><span className="text-sky-300">"ok"</span><span className="text-zinc-500">: </span><span className="text-amber-300">true</span></> },
    { indent: 0, content: <><span className="text-emerald-400">{"}"}</span></> },
  ];
  const steps = ["01 / PASTE PAYLOAD", "02 / VALIDATE SYNTAX", "03 / BEAUTIFY OUTPUT"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-6">
      <div className="relative flex w-full max-w-xs items-center justify-center" style={{ height: 132 }}>
        {/* minified, unreadable payload */}
        <div className="jf-min absolute inset-x-0 flex items-center justify-center">
          <div className="w-full truncate rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 font-mono text-zinc-500" style={{ fontSize: 10 }}>
            {'{"rows":[{"id":1,"cell":"A1"}],"ok":true}'}
            <span className="jf-caret text-emerald-400">▌</span>
          </div>
        </div>

        {/* expanded, formatted output */}
        <div className="absolute inset-x-0 top-0">
          {pretty.map((line, i) => (
            <div
              key={i}
              className="jf-line flex items-center font-mono leading-5"
              style={{ animationDelay: `${i * 0.11}s`, paddingLeft: line.indent * 14, fontSize: 10 }}
            >
              <span className="mr-3 select-none text-zinc-700" style={{ fontSize: 9 }}>{i + 1}</span>
              {line.content}
            </div>
          ))}
        </div>

        {/* validity badge */}
        <div className="jf-badge absolute bottom-0 right-0 flex items-center gap-1.5 rounded-full border border-emerald-500/50 bg-emerald-500/10 px-2.5 py-1">
          <svg className="h-3 w-3 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-mono uppercase tracking-widest text-emerald-300" style={{ fontSize: 9 }}>Valid</span>
        </div>
      </div>

      {/* stepped caption */}
      <div className="relative mt-3 h-4 w-full">
        {steps.map((s, i) => (
          <span
            key={s}
            className="cap absolute inset-x-0 text-center font-mono uppercase tracking-widest text-zinc-500"
            style={{ animationDelay: `${i * 2}s`, fontSize: 9 }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   PROJECT 3 ANIMATION — the catalog, then a search that filters it.
------------------------------------------------------------------ */
const GAMES = ["SNAKE", "TIC TAC TOE", "MAZE", "SPACE", "RUNNER", "+5 SOON"];

const GamesDomAnim = () => {
  const steps = ["01 / BROWSE CATALOG", "02 / SEARCH & FILTER", "03 / PLAY IN-PAGE"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ gap: 14 }}>
      {/* search field */}
      <div
        className="flex items-center rounded-full border border-zinc-700 bg-zinc-900"
        style={{ width: 196, padding: "5px 11px", gap: 7 }}
      >
        <svg className="text-zinc-600" style={{ width: 9, height: 9 }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <span className="relative font-mono" style={{ fontSize: 9 }}>
          <span className="gd-placeholder text-zinc-600">Search games…</span>
          <span className="gd-query absolute text-emerald-300" style={{ left: 0, top: 0 }}>
            snake<span className="jf-caret">▌</span>
          </span>
        </span>
      </div>

      {/* catalog grid — everything fades but the match */}
      <div className="grid grid-cols-3" style={{ gap: 7 }}>
        {GAMES.map((g, i) => (
          <div
            key={g}
            className={`flex items-center justify-center rounded border text-center font-mono leading-tight ${
              i === 0
                ? "gd-keep border-emerald-500/60 bg-emerald-500/10 text-emerald-300"
                : "gd-tile border-zinc-700 bg-zinc-900 text-zinc-500"
            }`}
            style={{ animationDelay: `${i * 0.06}s`, width: 62, height: 36, fontSize: 8, padding: 3 }}
          >
            {g}
          </div>
        ))}
      </div>

      {/* stepped caption */}
      <div className="relative h-4 w-full">
        {steps.map((s, i) => (
          <span
            key={s}
            className="cap absolute inset-x-0 text-center font-mono uppercase tracking-widest text-zinc-500"
            style={{ animationDelay: `${i * 2}s`, fontSize: 9 }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   CLIENT PROJECT ANIMATION — Enosh Engineering's enquiry pipeline:
   the form is sent, a row lands in the tracker sheet, the owner is alerted.
------------------------------------------------------------------ */
const ENOSH_URL = ""; // add the live site URL here to make the card a link

const SHEET_ROWS = [
  { who: "A. Verma", status: "Quoted", tone: "text-sky-300" },
  { who: "R. Singh", status: "Won", tone: "text-emerald-300" },
];

// Anchor when there's a URL, plain div otherwise (same idea as the GamesDom card)
const ClientCard = ({ href, children }) => {
  const className = "group block md:grid grid-cols-12 gap-8 items-center";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <div className={className}>{children}</div>
  );
};

const EnoshAnim = () => {
  const steps = ["01 / VISITOR ENQUIRES", "02 / LOGGED TO SHEET", "03 / OWNER ALERTED"];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ gap: 16 }}>
      <div className="flex items-center" style={{ gap: 12 }}>
        {/* enquiry form */}
        <div className="rounded-lg border border-zinc-700 bg-zinc-900" style={{ width: 92, padding: 8 }}>
          <p className="font-mono uppercase tracking-widest text-zinc-500" style={{ fontSize: 7, marginBottom: 6 }}>Enquiry</p>
          {[70, 54, 76].map((w) => (
            <div key={w} className="rounded-sm bg-zinc-700/70" style={{ width: `${w}%`, height: 4, marginBottom: 5 }} />
          ))}
          <div className="rounded-sm border border-zinc-700" style={{ height: 14, marginBottom: 6 }} />
          <div
            className="en-send rounded-sm bg-emerald-500/80 text-center font-mono font-bold text-zinc-950"
            style={{ fontSize: 7, padding: "2px 0" }}
          >
            SEND
          </div>
        </div>

        <span className="gc-flow font-mono text-emerald-500" style={{ fontSize: 12 }}>→</span>

        {/* tracker sheet */}
        <div className="relative rounded-lg border border-zinc-700 bg-zinc-900 font-mono" style={{ width: 150, fontSize: 7 }}>
          <div className="flex justify-between border-b border-zinc-700 text-zinc-500 uppercase tracking-widest" style={{ padding: "5px 8px" }}>
            <span>Client</span><span>Status</span>
          </div>
          {SHEET_ROWS.map((r) => (
            <div key={r.who} className="flex justify-between border-b border-zinc-800 text-zinc-400" style={{ padding: "4px 8px" }}>
              <span>{r.who}</span><span className={r.tone}>{r.status}</span>
            </div>
          ))}
          <div className="jf-line flex justify-between bg-emerald-500/10 text-emerald-200" style={{ padding: "4px 8px" }}>
            <span>New lead</span><span className="text-amber-300">New</span>
          </div>

          {/* alert badge */}
          <span
            className="jf-badge absolute rounded-full border border-emerald-500/60 bg-zinc-950 text-emerald-300 whitespace-nowrap"
            style={{ right: -8, top: -10, padding: "2px 7px", fontSize: 7 }}
          >
            ✉ owner alerted
          </span>
        </div>
      </div>

      {/* stepped caption */}
      <div className="relative h-4 w-full">
        {steps.map((s, i) => (
          <span
            key={s}
            className="cap absolute inset-x-0 text-center font-mono uppercase tracking-widest text-zinc-500"
            style={{ animationDelay: `${i * 2}s`, fontSize: 9 }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------
   JSON CSV VISUALIZER — both tools live on one site (https://jsoncsvvisualizer.com),
   so they share one card.
------------------------------------------------------------------ */
const TOOLS = ["JSON ⇄ CSV", "JSON Formatter"];

const ToolShowcase = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // 9s ≈ one and a half loops of the 6s animations, so neither gets cut
    // off mid-cycle every time
    const id = setInterval(() => setActive((n) => (n + 1) % TOOLS.length), 9000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div className="absolute z-10 flex gap-2" style={{ top: 16, left: 16 }}>
        {TOOLS.map((label, n) => (
          <span
            key={label}
            className={`font-mono uppercase tracking-widest rounded-full border transition-colors duration-500 ${
              n === active
                ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-300"
                : "border-zinc-800 text-zinc-600"
            }`}
            style={{ fontSize: 9, padding: "3px 9px" }}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: active === 0 ? 1 : 0 }}>
        <GridConverterAnim />
      </div>
      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: active === 1 ? 1 : 0 }}>
        <JsonFormatterAnim />
      </div>
    </>
  );
};

/* ------------------------------------------------------------------
   STORE — every template on the home page. Change a URL or price here
   and the cards update. Slugs are the Gumroad permalinks
   (elestack.gumroad.com/l/<slug>).
------------------------------------------------------------------ */
const STORE_URL = "https://elestack.gumroad.com";
const gumroad = (slug) => `${STORE_URL}/l/${slug}`;

const WEBSITES = [
  {
    slug: "launchpad", name: "Launchpad", kind: "SaaS website", price: "$39",
    blurb: "A complete 13-page SaaS website. Light & dark mode, no build step.",
    demo: "https://elestack-launchpad-demo.netlify.app",
  },
  {
    slug: "atelier", name: "Atelier", kind: "Agency & portfolio", price: "$49",
    blurb: "A bold, editorial 12-page website for studios, agencies and freelancers.",
    demo: "https://elestack-atelier-demo.netlify.app",
  },
  {
    slug: "lyceum", name: "Lyceum", kind: "School dashboard", price: "$49",
    blurb: "Three dashboards in one app: admin, teacher and student. 17 pages, charts included.",
    demo: "https://elestack-lyceum-demo.netlify.app",
  },
  {
    slug: "crema", name: "Crema", kind: "Café with ordering", price: "$49",
    blurb: "A minimal café website with menu, cart, checkout and order tracking. 13 pages.",
    demo: "https://elestack-crema-demo.netlify.app",
  },
];

const RESUMES = [
  {
    slug: "atlas", name: "Atlas", kind: "Two-column", price: "Free",
    blurb: "A modern two-column resume with a tinted sidebar, plus a matching cover letter.",
  },
  {
    slug: "meridian", name: "Meridian", kind: "Classic · ATS-friendly", price: "$5",
    blurb: "A timeless single-column resume with accent rules, plus a matching cover letter.",
  },
  {
    slug: "linen", name: "Linen", kind: "Minimal · ATS-friendly", price: "$5",
    blurb: "A calm, minimal resume and matching cover letter.",
  },
  {
    slug: "kestrel", name: "Kestrel", kind: "Colour header", price: "$5",
    blurb: "A confident resume with a colour header band and a two-column layout, plus a matching cover letter.",
  },
];

// Drawn rather than the ↗ character, which Windows renders as a blue emoji
const Arrow = () => (
  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
  </svg>
);

const ProductCard = ({ p }) => (
  <div className="store-card group">
    <a href={gumroad(p.slug)} target="_blank" rel="noopener noreferrer" className="store-shot">
      <img src={`/work/${p.slug}.webp`} alt={`${p.name} preview`} width="960" height="540" loading="lazy" />
    </a>
    <div className="store-body">
      <div className="store-head">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">{p.kind}</p>
        <span className={`store-price font-mono text-xs font-bold ${p.price === "Free" ? "is-free" : ""}`}>{p.price}</span>
      </div>
      <h4 className="text-2xl font-bold text-white">{p.name}</h4>
      <p className="text-zinc-400 leading-relaxed">{p.blurb}</p>
      <div className="store-links">
        <a href={gumroad(p.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          {p.price === "Free" ? "Download free" : "Get it on Gumroad"} <Arrow />
        </a>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Live demo <Arrow />
          </a>
        )}
      </div>
    </div>
  </div>
);

// Wide callout under each grid for the bundle that holds the whole row
const BundleCallout = ({ slug, title, note, price }) => (
  <a href={gumroad(slug)} target="_blank" rel="noopener noreferrer" className="store-bundle group">
    <div>
      <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{title}</p>
      <p className="text-sm text-zinc-400">{note}</p>
    </div>
    <span className="btn btn-solid">{price} on Gumroad <Arrow /></span>
  </a>
);

const StoreSection = ({ id, label, title, intro, children }) => (
  <section id={id} className="page-wrap store-section">
    <Reveal>
      <p className="text-sm font-bold text-emerald-500 tracking-widest uppercase">{label}</p>
      <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight" style={{ marginTop: 10 }}>{title}</h3>
      <p className="text-zinc-400 text-lg" style={{ marginTop: 10, maxWidth: 620 }}>{intro}</p>
    </Reveal>
    {children}
  </section>
);

const Home = () => (
  <>
    <section className="page-wrap home-hero">
      <Reveal delay={100}>
        <div className="flex items-center gap-3" style={{ marginBottom: 28 }}>
          <img src="/logo.svg" alt="" className="h-7 w-auto" width="47" height="28" />
          <span className="text-lg font-bold text-white tracking-widest uppercase">Elestack</span>
        </div>
      </Reveal>
      <Reveal delay={250}>
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-none">
          Website &amp; resume templates, <span className="text-emerald-400">ready to use.</span>
        </h1>
      </Reveal>
      <Reveal delay={400}>
        <p className="text-lg md:text-xl text-zinc-400 leading-relaxed" style={{ marginTop: 24, maxWidth: 640 }}>
          Websites built with HTML and Tailwind CSS, and resumes you edit in Microsoft Word.
          Download, make it yours and ship.
        </p>
        <div className="store-links" style={{ marginTop: 32 }}>
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
            Visit the Gumroad store <Arrow />
          </a>
          <a href={gumroad("atlas")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
            Free resume template <Arrow />
          </a>
        </div>
      </Reveal>
    </section>

    <StoreSection
      id="websites"
      label="Website templates"
      title="Launch a site in an afternoon"
      intro="Fully responsive, light & dark mode, no frameworks or build step. Commercial license for unlimited projects."
    >
      <div className="store-grid">
        {WEBSITES.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120}><ProductCard p={p} /></Reveal>
        ))}
      </div>
      <Reveal>
        <BundleCallout slug="bundle" title="All 4 website templates" note="Launchpad, Atelier, Lyceum and Crema, worth $186." price="$99" />
      </Reveal>
    </StoreSection>

    <StoreSection
      id="resumes"
      label="Resume templates"
      title="Resumes that look the part"
      intro="Edit in Microsoft Word. Each design has a matching cover letter, 4 colour themes, and US Letter & A4 sizes."
    >
      <div className="store-grid">
        {RESUMES.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120}><ProductCard p={p} /></Reveal>
        ))}
      </div>
      <Reveal>
        <BundleCallout slug="resume-collection" title="The Resume Collection" note="All 4 resume designs with cover letters, worth $15." price="$12" />
      </Reveal>
    </StoreSection>

    <section className="page-wrap" style={{ paddingBottom: 120 }}>
      <Reveal>
        <a href="/projects/" className="store-bundle group">
          <div>
            <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">Apps, tools and client work</p>
            <p className="text-sm text-zinc-400">JSON CSV Visualizer, GamesDom and more.</p>
          </div>
          <span className="btn btn-ghost">See projects →</span>
        </a>
      </Reveal>
    </section>
  </>
);

/* ------------------------------------------------------------------
   PROJECTS — the apps and client work that used to be the home page.
------------------------------------------------------------------ */
const Projects = () => (
  <section id="work" className="page-wrap page-top">
    <Reveal>
      <p className="text-sm font-bold text-emerald-500 tracking-widest uppercase">Projects</p>
      <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter" style={{ marginTop: 10 }}>
        Apps, tools &amp; client work
      </h1>
      <p className="text-zinc-400 text-lg leading-relaxed" style={{ marginTop: 16, maxWidth: 620, marginBottom: 96 }}>
        Elestack is my product label and freelance studio. Everything I build on my own ships
        under it, and it's how I take on client work.
      </p>
    </Reveal>

    <div className="space-y-32">

      {/* One card: both tools ship as part of the same site, live at jsoncsvvisualizer.com */}
      <Reveal>
        <a
          href="https://jsoncsvvisualizer.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group block md:grid grid-cols-12 gap-8 items-center"
        >
          <div className="col-span-7 bg-zinc-900/50 aspect-video rounded-2xl overflow-hidden border border-zinc-800 group-hover:border-emerald-500/50 transition-colors relative flex items-center justify-center mb-6 md:mb-0">
            <ToolShowcase />
          </div>
          <div className="col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 mb-2">An Elestack product</p>
            <h2 className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-4">JSON CSV Visualizer</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              A toolkit for everyday developer chores: convert structured data between JSON and CSV, and beautify or validate minified payloads. Every tool runs entirely in the browser, so nothing you paste is ever sent to a server.
            </p>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live · jsoncsvvisualizer.com <Arrow />
            </span>
          </div>
        </a>
      </Reveal>

      {/* GamesDom — no link yet, so this card is a div, not an anchor */}
      <Reveal delay={100}>
        <div className="group block md:grid grid-cols-12 gap-8 items-center">
          <div className="col-span-5 order-2 md:order-1 mt-6 md:mt-0">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 mb-2">An Elestack product</p>
            <h2 className="text-3xl font-bold text-white mb-4">GamesDom</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-5">
              A portal for free browser games - a searchable catalog where every title gets its own page and plays instantly, with nothing to install.
            </p>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Working today: catalog with live search and suggestions, per-game pages, Snake Arena and Tic Tac Toe playable. Next up: the remaining games and player accounts.
            </p>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-400/90">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              In progress
            </span>
          </div>
          {/* no hover highlight: the card isn't a link yet */}
          <div className="col-span-7 order-1 md:order-2 bg-zinc-900/50 aspect-video rounded-2xl overflow-hidden border border-zinc-800 relative flex items-center justify-center">
            <GamesDomAnim />
          </div>
        </div>
      </Reveal>

      {/* Enosh Engineering — client work; becomes a link once ENOSH_URL is set */}
      <Reveal delay={100}>
        <ClientCard href={ENOSH_URL}>
          <div className="col-span-7 bg-zinc-900/50 aspect-video rounded-2xl overflow-hidden border border-zinc-800 group-hover:border-emerald-500/50 transition-colors relative flex items-center justify-center mb-6 md:mb-0">
            <EnoshAnim />
          </div>
          <div className="col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 mb-2">Client project · Elestack</p>
            <h2 className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-4">Enosh Engineering</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-5">
              Website and lead automation for a precision machine-component manufacturer. A responsive multi-page site with a client showcase, plus an enquiry pipeline that logs every lead to Google Sheets, alerts the owner, and emails the customer a confirmation.
            </p>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              HTML, Tailwind CSS, JavaScript, Google Apps Script. Spam and offensive-language filtering on both the site and the script.
            </p>
            <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {ENOSH_URL ? <>Live · {ENOSH_URL.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <Arrow /></> : "Deployed · client site"}
            </span>
          </div>
        </ClientCard>
      </Reveal>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   ABOUT — kept short on purpose. Everything here comes from the
   resume; keep the two in sync.
   Photo: put your picture at public/profile.jpg (square works best).
   Until it exists, the "E" monogram shows instead.
------------------------------------------------------------------ */
const PROFILE_PHOTO = "/profile.jpg";

const ROLES = [
  {
    period: "Mar 2026 — Present",
    title: "Freelance Web Developer",
    org: "Elestack",
    note: "Website and enquiry automation for Enosh Engineering, a precision-component manufacturer.",
  },
  {
    period: "Jul 2025 — Feb 2026",
    title: "Assistant Software Developer",
    org: "Dr. Herald Innovations",
    note: "Built the company website and an Android music-streaming prototype.",
  },
  {
    period: "Jul — Aug 2023",
    title: "Web Development Intern",
    org: "Academor",
    note: "Built a 7-day weather forecast site on the OpenWeatherMap API.",
  },
];

const SKILLS = [
  "JavaScript", "Python", "HTML", "CSS", "React", "Tailwind CSS", "Flask", "Node.js",
  "PostgreSQL", "MySQL", "Git", "Figma", "Google Apps Script",
];

const EDUCATION = [
  { degree: "Master of Computer Applications", school: "K.R. Mangalam University, Gurugram", period: "2022 — 2024" },
  { degree: "Bachelor of Computer Applications", school: "St. Xavier's College, Jaipur", period: "2018 — 2021" },
];

const Avatar = () => {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="about-avatar about-avatar-fallback" aria-hidden="true">E</div>
  ) : (
    <img src={PROFILE_PHOTO} alt="Eleena" className="about-avatar" width="112" height="112" onError={() => setFailed(true)} />
  );
};

const AboutLabel = ({ children }) => (
  <p className="font-mono text-xs uppercase tracking-widest text-zinc-500" style={{ marginBottom: 18 }}>{children}</p>
);

const About = () => (
  <section id="about" className="page-wrap page-top about-page">
    <Reveal>
      <div className="about-head">
        <Avatar />
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">Eleena</h1>
          <p className="text-emerald-400 font-medium" style={{ marginTop: 6 }}>Full Stack Developer · Founder of Elestack</p>
        </div>
      </div>
      <p className="text-lg md:text-xl text-zinc-300 leading-relaxed" style={{ marginTop: 40, maxWidth: 680 }}>
        I build websites, web apps and the automation behind them. Through Elestack I sell
        ready-to-use website and resume templates and take on freelance projects.
      </p>
    </Reveal>

    <Reveal delay={100}>
      <div className="about-block">
        <AboutLabel>Experience</AboutLabel>
        <div className="about-roles">
          {ROLES.map((r) => (
            <div key={r.title} className="about-role">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 about-role-date">{r.period}</p>
              <div>
                <p className="text-white font-semibold">{r.title} <span className="text-emerald-400 font-normal">· {r.org}</span></p>
                <p className="text-zinc-400" style={{ marginTop: 4 }}>{r.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>

    <Reveal delay={100}>
      <div className="about-two">
        <div>
          <AboutLabel>Skills</AboutLabel>
          <div className="about-chips">
            {SKILLS.map((s) => (
              <span key={s} className="about-chip rounded-full border border-zinc-800 bg-zinc-900/60 font-mono text-xs text-zinc-300">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <AboutLabel>Education</AboutLabel>
          <div className="about-edu">
            {EDUCATION.map((e) => (
              <div key={e.degree}>
                <p className="text-white font-semibold">{e.degree}</p>
                <p className="text-sm text-zinc-400">{e.school} · {e.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

/* ------------------------------------------------------------------
   NAV — one bar on every page. Pages are real files (/, /projects/,
   /about/), so plain links work on any static host.
------------------------------------------------------------------ */
const PAGES = [
  { key: "home", href: "/", label: "Templates" },
  { key: "projects", href: "/projects/", label: "Projects" },
  { key: "about", href: "/about/", label: "About" },
];

const currentPage = () => {
  const p = window.location.pathname;
  if (p.startsWith("/projects")) return "projects";
  if (p.startsWith("/about")) return "about";
  return "home";
};

const Nav = ({ page }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav-bar fixed inset-x-0 top-0 z-50 flex items-center justify-between ${scrolled ? "is-scrolled" : ""}`}>
      <a href="/" aria-label="Elestack home" className="flex items-center">
        <img src="/logo.svg" alt="Elestack" className="h-5 w-auto" width="33" height="20" />
      </a>
      <ul className="nav-links flex items-center">
        {PAGES.map((l) => (
          <li key={l.key}>
            <a
              href={l.href}
              aria-current={page === l.key ? "page" : undefined}
              className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                page === l.key ? "text-emerald-400" : "text-zinc-400 hover:text-emerald-400"
              }`}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li className="nav-store">
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm">
            Store <Arrow />
          </a>
        </li>
      </ul>
    </nav>
  );
};

/* ------------------------------------------------------------------
   FOOTER — contact, links and the robot, on every page.
------------------------------------------------------------------ */
const Footer = () => (
  <section id="contact" className="py-32 px-6 border-t border-zinc-900 relative">
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <Reveal>
        <div className="text-center md:text-left">
          <h4 className="text-2xl font-bold text-white mb-2">Let's build something.</h4>
          <a href="mailto:info@elestack.com" className="text-zinc-400 hover:text-emerald-400 transition-colors">info@elestack.com</a>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="flex gap-6">
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">Gumroad</a>
          <a href="https://github.com/eleena1301" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">GitHub</a>
          <a href="https://linkedin.com/in/eleena1301" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">LinkedIn</a>
        </div>
      </Reveal>
    </div>

    {/* --- THE 3D ROBOT EASTER EGG --- */}
    {/* Stands on the footer line. Hover him to make him turn and wave faster. */}
    <div className="rb-wrap absolute cursor-pointer group">
      <div className="rb-tip absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-zinc-900 text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
        wow, you scrolled all the way down here!
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></div>
      </div>

      <Robot3D />
    </div>
  </section>
);

export default function App() {
  const page = currentPage();

  return (
    <div className="site text-zinc-300 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* overflow-x-hidden: absolutely-positioned decoration (the robot, the
        tooltip) can extend past the viewport on narrow screens, and any
        overflow gives the whole page a horizontal scrollbar. */}
      <Styles />
      <Nav page={page} />

      {/* brand glow, same green-black as the YouTube banner */}
      <div className="site-glow fixed inset-0 z-0 pointer-events-none" />

      <main className="relative z-10">
        {page === "home" && <Home />}
        {page === "projects" && <Projects />}
        {page === "about" && <About />}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
