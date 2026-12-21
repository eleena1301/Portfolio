"use client";

import { useState, useRef } from "react";

/* Profile card files live in public/: profile.webp (front, 3:4) and
   profile-wave.webm / .mp4 (the 3-second wave on the back). */
const PROFILE_PHOTO = "/profile.webp";

/* Profile card: the picture on the front; hover (or tap on a phone) flips
   it to a looping wave on the back. The video only plays while it shows. */
export default function ProfileCard() {
  const [flipped, setFlipped] = useState(false);
  const video = useRef(null);
  const pointer = useRef(null);

  const flip = (on) => {
    setFlipped(on);
    const v = video.current;
    if (!v) return;
    if (on) {
      v.currentTime = 0;
      v.play().catch(() => {}); // a blocked autoplay just leaves the first frame
    } else {
      v.pause();
    }
  };

  return (
    <button
      type="button"
      className={`profile-card ${flipped ? "is-flipped" : ""}`}
      aria-label="Eleena waving hello"
      // a mouse flips on hover; touch and keyboard flip on tap / Enter
      onPointerEnter={(e) => e.pointerType === "mouse" && flip(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && flip(false)}
      onPointerDown={(e) => { pointer.current = e.pointerType; }}
      onClick={() => {
        if (pointer.current !== "mouse") flip(!flipped);
        pointer.current = null;
      }}
    >
      <span className="profile-inner">
        <span className="profile-face">
          <img src={PROFILE_PHOTO} alt="" width="480" height="480" />
        </span>
        <span className="profile-face profile-back">
          <video ref={video} muted loop playsInline preload="metadata" poster={PROFILE_PHOTO} width="360" height="360">
            <source src="/profile-wave.webm" type="video/webm" />
            <source src="/profile-wave.mp4" type="video/mp4" />
          </video>
          <span className="profile-hi">Hi! 👋</span>
        </span>
      </span>
    </button>
  );
}
