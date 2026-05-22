"use client";
import { useRef, useEffect, useState } from "react";

function VideoItem({ vid, apiUrl }) {
  const src = vid.video_path?.startsWith("http")
    ? vid.video_path
    : `${apiUrl}${vid.video_path}`;

  return (
    <div className="relative shrink-0 w-44 h-72 md:w-52 md:h-80 rounded-2xl overflow-hidden cursor-pointer group/video bg-black/20">
      <video
        src={src}
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        controls
      />

      {/* Student name tag (Bottom Left) - pointer-events-none so it doesn't block controls */}
      {vid.student_name && (
        <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10">
          <p className="text-white text-xs font-semibold truncate">{vid.student_name}</p>
        </div>
      )}
    </div>
  );
}


export default function VideoSlider({ videos, direction = "left", apiUrl }) {
  const [isHovered, setIsHovered] = useState(false);

  if (!videos || videos.length === 0) return null;

  // Duplicate videos until we have at least 6 items (to cover screen but save GPU)
  let baseVideos = [...videos];
  while (baseVideos.length < 6) {
    baseVideos = [...baseVideos, ...videos];
  }

  // We duplicate the base array exactly once to create a seamless CSS scroll effect.
  // The CSS animation will translate from 0 to -50% and then reset instantly.
  const displayVideos = [...baseVideos, ...baseVideos];
  
  // Animation duration scales with the number of base items so speed remains constant
  const duration = baseVideos.length * 4;

  return (
    <div 
      className="overflow-hidden w-full relative flex" 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      onTouchCancel={() => setIsHovered(false)}
    >
      <div
        className="flex gap-4 w-max"
        style={{
          animation: `${direction === "left" ? "marquee-left" : "marquee-right"} ${duration}s linear infinite`,
          animationPlayState: isHovered ? "paused" : "running"
        }}
      >
        {displayVideos.map((vid, idx) => (
          <VideoItem key={`${vid.id}-${idx}`} vid={vid} apiUrl={apiUrl} />
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(calc(-50% - 0.5rem), 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(calc(-50% - 0.5rem), 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      `}</style>
    </div>
  );
}
