"use client";

import { useEffect, useRef } from "react";

/* Laptop with a screen recording, and a phone in front of it. Files are
   public/work/<laptop>.{webm,mp4,webp} and <phone>.{webm,mp4,webp}.
   Both videos play only while the card is on screen. */
const DeviceVideo = ({ name, width, height }) => (
  <video muted loop playsInline preload="metadata" poster={`/work/${name}.webp`} width={width} height={height}>
    <source src={`/work/${name}.webm`} type="video/webm" />
    <source src={`/work/${name}.mp4`} type="video/mp4" />
  </video>
);

export default function DeviceShowcase({ laptop, phone, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const videos = [...box.querySelectorAll("video")];
    const io = new IntersectionObserver(([entry]) => {
      videos.forEach((v) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    }, { threshold: 0.3 });
    io.observe(box);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="jcv-stage" role="img" aria-label={label}>
      <div className="jcv-laptop">
        <div className="jcv-screen"><DeviceVideo name={laptop} width="960" height="600" /></div>
        <div className="jcv-base" />
      </div>
      <div className="jcv-phone"><DeviceVideo name={phone} width="360" height="640" /></div>
    </div>
  );
}
