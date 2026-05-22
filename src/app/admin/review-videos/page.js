"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminReviewVideos() {
  const { data, loadAllData } = useAdminContext();
  const { reviewVideos } = data;

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoForm, setVideoForm] = useState({
    student_name: "", type: "student_review", order: 1, video_path: ""
  });
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    setVideoFile(file);
    setVideoPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveVideo = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("student_name", videoForm.student_name || "");
    formData.append("type", videoForm.type);
    formData.append("order", videoForm.order || 1);
    
    if (videoForm.video_path && !videoFile) {
        formData.append("video_path", videoForm.video_path);
    }
    if (videoFile) {
      formData.append("video", videoFile);
    }

    const isUpdate = !!selectedVideo;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/review-videos/${selectedVideo.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/review-videos`;

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Slider Video saved!");
      setSelectedVideo(null);
      setVideoFile(null);
      setVideoPreview(null);
      setVideoForm({ student_name: "", type: "student_review", order: 1, video_path: "" });
      loadAllData();
    } else {
      alert("Failed to save slider video.");
    }
  };

  const deleteVideo = async (id) => {
    if (!confirm("Delete this video?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/review-videos/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Video deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Slider Videos (Reviews / Fashion Shows)</h3>
        <button
          onClick={() => {
            setSelectedVideo(null);
            setVideoFile(null);
            setVideoPreview(null);
            setVideoForm({ student_name: "", type: "student_review", order: 1, video_path: "" });
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add Video
        </button>
      </div>

      <form onSubmit={saveVideo} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedVideo ? "Edit Video" : "Upload New Video"}</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Student Name / Title (Optional)</label>
            <input type="text" value={videoForm.student_name} onChange={(e) => setVideoForm({ ...videoForm, student_name: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="e.g. Priya M." />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Video Type</label>
            <select value={videoForm.type} onChange={(e) => setVideoForm({ ...videoForm, type: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none">
              <option value="student_review">Student Review (Moves Right)</option>
              <option value="fashion_show">Fashion Show (Moves Left)</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Order Position</label>
            <input type="number" value={videoForm.order} onChange={(e) => setVideoForm({ ...videoForm, order: parseInt(e.target.value) })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Video File Upload</label>
            <input type="file" accept="video/*" onChange={handleVideoChange} className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">OR Video URL</label>
            <input type="text" value={videoForm.video_path || ""} onChange={(e) => setVideoForm({ ...videoForm, video_path: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="https://..." />
          </div>
        </div>

        {(videoPreview || videoForm.video_path) && (
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-dark/50 uppercase">Current Video Preview</p>
            <video src={videoPreview || (videoForm.video_path?.startsWith("http") ? videoForm.video_path : `${process.env.NEXT_PUBLIC_API_URL}${videoForm.video_path}`)} className="h-32 rounded-lg" controls></video>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            Save Video
          </button>
          {selectedVideo && (
            <button
              type="button"
              onClick={() => {
                setSelectedVideo(null);
                setVideoFile(null);
                setVideoPreview(null);
                setVideoForm({ student_name: "", type: "student_review", order: 1, video_path: "" });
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
          {reviewVideos.map((v) => (
            <div key={v.id} className="py-4 flex justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <video src={v.video_path.startsWith("http") ? v.video_path : `${process.env.NEXT_PUBLIC_API_URL}${v.video_path}`} className="h-12 w-12 object-cover rounded-md" />
                <div>
                  <span className={`text-[10px] uppercase font-bold text-white px-2 py-0.5 rounded-full ${v.type === 'student_review' ? 'bg-blue-500' : 'bg-purple-500'}`}>
                    {v.type === 'student_review' ? 'Student Review' : 'Fashion Show'}
                  </span>
                  {v.student_name && <p className="font-bold text-sm mt-1">{v.student_name}</p>}
                  <p className="text-xs text-dark/40 mt-1">Order: {v.order}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedVideo(v);
                    setVideoFile(null);
                    setVideoPreview(null);
                    setVideoForm({ student_name: v.student_name, type: v.type, order: v.order, video_path: v.video_path });
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteVideo(v.id)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
          
          {reviewVideos.length === 0 && (
            <p className="text-sm text-dark/50 py-4">No slider videos uploaded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
