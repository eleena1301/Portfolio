/* The 3D robot easter egg in the footer. Pure markup and CSS, so it
   renders on the server with no client JavaScript. */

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
   you and lights the blue bits.
------------------------------------------------------------------ */
export default function Robot3D() {
  const accent = {
    front: "#0ea5e9",
    back: "#0369a1",
    side: "#0284c7",
    top: "#38bdf8",
    bottom: "#075985",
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
        backgroundColor: "#38bdf8",
        boxShadow: "0 0 8px 1px rgba(56,189,248,.8)",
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
          <Box3D w={7} h={7} d={7} pos="translateY(-55px)" shade={accent} glow />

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
                backgroundColor: "#080a0c",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,.9), 0 0 0 1px rgba(56,189,248,.3)",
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
                    backgroundColor: "#7dd3fc",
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
}
