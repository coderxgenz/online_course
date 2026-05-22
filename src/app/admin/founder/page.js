"use client";
import React, { useState, useEffect } from "react";
import { useAdminContext } from "../layout";

export default function AdminFounder() {
  const { data, loadAllData } = useAdminContext();
  const { settings } = data;

  const [settingsForm, setSettingsForm] = useState({ founder_video_url: "" });

  useEffect(() => {
    if (settings) {
      setSettingsForm({ founder_video_url: settings.founder_video_url || "" });
    }
  }, [settings]);

  const saveSettings = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsForm),
    });
    if (res.ok) {
      alert("Founder video updated successfully!");
      loadAllData();
    } else {
      alert("Failed to save settings.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h3 className="font-serif text-2xl font-bold text-dark">Founder Story Video</h3>
        <p className="text-sm text-dark/50 mt-1">
          Paste a YouTube embed URL below. This video will appear in the &quot;Founder Story&quot; section on the homepage.
        </p>
      </div>

      <form onSubmit={saveSettings} className="bg-cream/20 p-8 rounded-2xl border border-dark/5 space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">
            Founder Video Embed URL
          </label>
          <input
            type="url"
            placeholder="https://www.youtube.com/embed/XXXXXXXXXXX"
            value={settingsForm.founder_video_url || ""}
            onChange={(e) => setSettingsForm({ ...settingsForm, founder_video_url: e.target.value })}
            className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 transition"
          />
          <p className="text-xs text-dark/40 pl-2">
            Example: <span className="font-mono">https://www.youtube.com/embed/6bJ5XYTvUcc</span>
          </p>
        </div>

        {settingsForm.founder_video_url ? (
          <div className="space-y-2">
            <p className="text-xs font-bold text-dark/50 uppercase">Live Preview</p>
            <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-gold/20">
              <iframe
                className="w-full aspect-video"
                src={settingsForm.founder_video_url}
                title="Founder Story Preview"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ) : (
          <div className="bg-dark/5 border border-dashed border-dark/15 rounded-2xl h-48 flex flex-col items-center justify-center gap-3 text-dark/30">
            <i className="fas fa-video text-4xl text-gold/40"></i>
            <p className="text-sm font-semibold">No video URL set yet</p>
            <p className="text-xs">Enter a YouTube embed URL above to preview it here</p>
          </div>
        )}

        <button type="submit" className="bg-gold text-dark rounded-full px-8 py-2.5 text-sm font-bold shadow-md hover:bg-[#b0884b] transition flex items-center gap-2">
          <i className="fas fa-save"></i> Save Founder Video
        </button>
      </form>
    </div>
  );
}
