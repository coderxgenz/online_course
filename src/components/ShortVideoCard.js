"use client";

import { useRef, useState, useCallback } from "react";

export default function ShortVideoCard({ vid }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const resolveUrl = (path) =>
    path?.startsWith("http") ? path : `${process.env.NEXT_PUBLIC_API_URL}${path}`;

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = true;
      setMuted(true);
      videoRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setPlaying(false);
    }
  }, []);

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  const seek = (e, seconds) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(
      0,
      Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + seconds)
    );
  };

  // Determine tag badge colours
  const tagStyles = {
    LIVE: "bg-pink-500",
    EVENT: "bg-purple-600",
    REVIEW: "bg-green-500",
  };
  const tagBg = vid.tag_color || tagStyles[vid.tag_name?.toUpperCase()] || "bg-gold";

  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
      style={{ aspectRatio: "9/16" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* VIDEO */}
      <video
        ref={videoRef}
        src={resolveUrl(vid.video_path)}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted
        playsInline
        preload="metadata"
      />

      {/* DARK GRADIENT OVERLAY — always visible at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

      {/* TAG BADGE */}
      <div className="absolute top-4 left-4 z-10">
        <span
          className={`${tagBg} text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5`}
        >
          {vid.tag_name?.toUpperCase() === "LIVE" && (
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" />
          )}
          {vid.tag_name || "VIDEO"}
        </span>
      </div>

      {/* CONTROLS — fade in on hover */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-end pb-6 gap-4 transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* SEEK + PLAY/PAUSE ROW */}
        <div className="flex items-center gap-5">
          {/* Seek back 10s */}
          <button
            onClick={(e) => seek(e, -10)}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition"
            title="Back 10s"
          >
            <i className="fas fa-backward text-sm" />
          </button>

          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/50 transition shadow-xl"
            title={playing ? "Pause" : "Play"}
          >
            <i className={`fas ${playing ? "fa-pause" : "fa-play"} text-lg`} />
          </button>

          {/* Seek forward 10s */}
          <button
            onClick={(e) => seek(e, 10)}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition"
            title="Forward 10s"
          >
            <i className="fas fa-forward text-sm" />
          </button>
        </div>

        {/* MUTE / UNMUTE */}
        <button
          onClick={toggleMute}
          className="flex items-center gap-2 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-white/40 transition"
        >
          <i className={`fas ${muted ? "fa-volume-mute" : "fa-volume-up"}`} />
          {muted ? "Unmute" : "Mute"}
        </button>
      </div>
    </div>
  );
}
