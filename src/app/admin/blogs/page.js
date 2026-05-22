"use client";
import React, { useState } from "react";
import { useAdminContext } from "../layout";

export default function AdminBlogs() {
  const { data, loadAllData } = useAdminContext();
  const { blogs } = data;

  const [selectedBlog, setSelectedBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read"
  });
  const [blogFile, setBlogFile] = useState(null);
  const [blogPreview, setBlogPreview] = useState(null);

  const handleBlogChange = (e) => {
    const file = e.target.files[0];
    setBlogFile(file);
    setBlogPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", blogForm.title || "");
    formData.append("category", blogForm.category || "");
    formData.append("excerpt", blogForm.excerpt || "");
    formData.append("content", blogForm.content || "");
    formData.append("read_time", blogForm.read_time || "");

    if (blogFile) {
      formData.append("cover_image", blogFile);
    }

    const isUpdate = !!selectedBlog;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${selectedBlog.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/blogs`;

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert(isUpdate ? "Blog article updated!" : "Blog article created!");
      setSelectedBlog(null);
      setBlogFile(null);
      setBlogPreview(null);
      setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
      loadAllData();
    } else {
      alert("Failed to save blog. Check console for details.");
    }
  };

  const deleteBlog = async (id) => {
    if (!confirm("Delete this blog article?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Blog deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Editorial Magazine</h3>
        <button
          onClick={() => {
            setSelectedBlog(null);
            setBlogFile(null);
            setBlogPreview(null);
            setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
          }}
          className="bg-dark text-cream rounded-full px-4 py-1.5 text-xs font-bold hover:bg-dark/80 transition"
        >
          + Add New Article
        </button>
      </div>

      <form onSubmit={saveBlog} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">{selectedBlog ? `Edit Article: ${selectedBlog.title}` : "Draft Editorial Column"}</h4>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Article Title</label>
            <input type="text" required value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Category</label>
            <input type="text" required value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="DESIGN TRENDS, TECHNOLOGY, CAREER" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Excerpt / Intro Summary</label>
            <input type="text" required value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Read Time</label>
            <input type="text" value={blogForm.read_time} onChange={(e) => setBlogForm({ ...blogForm, read_time: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="5 min read" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Article Content</label>
          <textarea rows="6" required value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className="w-full bg-white border border-dark/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none"></textarea>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Cover Image</label>
            <input type="file" accept="image/*" onChange={handleBlogChange} className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none" />
          </div>
          {blogPreview && (
            <div className="space-y-1 mt-2">
              <label className="text-[10px] font-bold text-dark/50 uppercase">Preview</label>
              <div className="flex items-center">
                <img src={blogPreview} alt="Blog Preview" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm mr-2" />
                <button type="button" onClick={() => { setBlogFile(null); setBlogPreview(null); }} className="text-red-600 hover:text-red-800">✕</button>
              </div>
            </div>
          )}
          {selectedBlog && selectedBlog.cover_image && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-dark/50 uppercase">Current Cover Image</label>
              <img src={selectedBlog.cover_image.startsWith("http") ? selectedBlog.cover_image : `${process.env.NEXT_PUBLIC_API_URL}${selectedBlog.cover_image}`} alt="Current Cover" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm" />
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            {selectedBlog ? "Update Article" : "Publish Article"}
          </button>
          {selectedBlog && (
            <button
              type="button"
              onClick={() => {
                setSelectedBlog(null);
                setBlogFile(null);
                setBlogPreview(null);
                setBlogForm({ title: "", category: "DESIGN TRENDS", excerpt: "", content: "", read_time: "5 min read" });
              }}
              className="border border-dark/30 rounded-full px-6 py-2 text-xs font-medium hover:bg-dark hover:text-cream transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-bold text-sm text-dark uppercase tracking-wider">Published Articles</h4>
        <div className="divide-y divide-dark/5">
          {blogs.map((b) => (
            <div key={b.id} className="py-4 flex justify-between items-center gap-4">
              <div>
                <h5 className="font-bold text-sm text-dark line-clamp-1">{b.title}</h5>
                <p className="text-xs text-dark/40">{b.category} · {b.read_time}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSelectedBlog(b);
                    setBlogForm({
                      title: b.title,
                      category: b.category,
                      excerpt: b.excerpt || "",
                      content: b.content,
                      read_time: b.read_time || "5 min read",
                    });
                  }}
                  className="bg-dark/5 hover:bg-dark/10 text-dark rounded-full px-3.5 py-1.5 text-xs font-bold transition"
                >
                  Edit
                </button>
                <button onClick={() => deleteBlog(b.id)} className="bg-red-50 hover:bg-red-100 text-red-600 rounded-full px-3.5 py-1.5 text-xs font-bold transition">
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
