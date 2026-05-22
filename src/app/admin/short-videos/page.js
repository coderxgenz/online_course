"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminShortVideos() {
  const { data, loadAllData } = useAdminContext();
  const { shortVideos } = data;

  const [selectedShortVideo, setSelectedShortVideo] = useState(null);
  const [shortVideoForm, setShortVideoForm] = useState({
    tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: ""
  });
  const [shortVideoFile, setShortVideoFile] = useState(null);
  const [shortVideoPreview, setShortVideoPreview] = useState(null);

  const handleShortVideoChange = (e) => {
    const file = e.target.files[0];
    setShortVideoFile(file);
    setShortVideoPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveShortVideo = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("tag_name", shortVideoForm.tag_name || "");
    formData.append("tag_color", shortVideoForm.tag_color || "");
    formData.append("order", shortVideoForm.order || 1);
    
    if (shortVideoForm.video_path && !shortVideoFile) {
        formData.append("video_path", shortVideoForm.video_path);
    }
    if (shortVideoFile) {
      formData.append("video", shortVideoFile);
    }

    const isUpdate = !!selectedShortVideo;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/short-videos/${selectedShortVideo.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/short-videos`;

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Short Video saved!");
      setSelectedShortVideo(null);
      setShortVideoFile(null);
      setShortVideoPreview(null);
      setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
      loadAllData();
    } else {
      alert("Failed to save short video.");
    }
  };

  const deleteShortVideo = async (id) => {
    if (!confirm("Delete this short video?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/short-videos/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Video deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Short Videos (Reels)</h3>
        <button
          onClick={() => {
            setSelectedShortVideo(null);
            setShortVideoFile(null);
            setShortVideoPreview(null);
            setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add Short Video
        </button>
      </div>

      <form onSubmit={saveShortVideo} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedShortVideo ? "Edit Short Video" : "Upload New Short Video"}</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Tag Name</label>
            <input type="text" value={shortVideoForm.tag_name} onChange={(e) => setShortVideoForm({ ...shortVideoForm, tag_name: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="e.g. LIVE, REVIEW, EVENT" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Tag Color Class</label>
            <input type="text" value={shortVideoForm.tag_color} onChange={(e) => setShortVideoForm({ ...shortVideoForm, tag_color: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="e.g. bg-pink-500, bg-green-500" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Order</label>
            <input type="number" value={shortVideoForm.order} onChange={(e) => setShortVideoForm({ ...shortVideoForm, order: parseInt(e.target.value) })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Video File Upload</label>
            <input type="file" accept="video/*" onChange={handleShortVideoChange} className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">OR Video URL</label>
            <input type="text" value={shortVideoForm.video_path || ""} onChange={(e) => setShortVideoForm({ ...shortVideoForm, video_path: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="https://..." />
          </div>
        </div>

        {(shortVideoPreview || shortVideoForm.video_path) && (
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-dark/50 uppercase">Current Video Preview</p>
            <video src={shortVideoPreview || (shortVideoForm.video_path?.startsWith("http") ? shortVideoForm.video_path : `${process.env.NEXT_PUBLIC_API_URL}${shortVideoForm.video_path}`)} className="h-32 rounded-lg" controls></video>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            Save Short Video
          </button>
          {selectedShortVideo && (
            <button
              type="button"
              onClick={() => {
                setSelectedShortVideo(null);
                setShortVideoFile(null);
                setShortVideoPreview(null);
                setShortVideoForm({ tag_name: "LIVE", tag_color: "bg-pink-500", order: 1, video_path: "" });
              }}
              className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Current Videos</h4>
        <div className="divide-y divide-dark/5">
          {shortVideos.map((v) => (
            <div key={v.id} className="py-4 flex justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <video src={v.video_path.startsWith("http") ? v.video_path : `${process.env.NEXT_PUBLIC_API_URL}${v.video_path}`} className="h-12 w-12 object-cover rounded-md" />
                <div>
                  <span className={`text-[10px] uppercase font-bold text-white px-2 py-0.5 rounded-full ${v.tag_color}`}>{v.tag_name}</span>
                  <p className="text-xs text-dark/40 mt-1">Order: {v.order}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedShortVideo(v);
                    setShortVideoFile(null);
                    setShortVideoPreview(null);
                    setShortVideoForm({ tag_name: v.tag_name, tag_color: v.tag_color, order: v.order, video_path: v.video_path });
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteShortVideo(v.id)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
