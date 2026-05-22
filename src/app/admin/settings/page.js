"use client";
import React, { useState, useEffect } from "react";
import { useAdminContext } from "../layout";
import Image from "next/image";

export default function AdminSettings() {
  const { data, loadAllData } = useAdminContext();
  const { settings } = data;

  const [settingsForm, setSettingsForm] = useState({
    contact_email: "", contact_phone: "", address: "",
    instagram_url: "", facebook_url: "", youtube_url: ""
  });
  
  const [logoFile, setLogoFile] = useState(null);
  const [faviconFile, setFaviconFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [faviconPreview, setFaviconPreview] = useState(null);

  useEffect(() => {
    if (settings) {
      setSettingsForm({
        contact_email: settings.contact_email || "",
        contact_phone: settings.contact_phone || "",
        address: settings.address || "",
        instagram_url: settings.instagram_url || "",
        facebook_url: settings.facebook_url || "",
        youtube_url: settings.youtube_url || "",
      });
      setLogoPreview(settings.logo_image || null);
      setFaviconPreview(settings.favicon_image || null);
    }
  }, [settings]);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    setLogoFile(file);
    setLogoPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleFaviconChange = (e) => {
    const file = e.target.files[0];
    setFaviconFile(file);
    setFaviconPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    // Append standard fields
    Object.keys(settingsForm).forEach((key) => {
      formData.append(key, settingsForm[key]);
    });
    
    // Append files if selected
    if (logoFile) formData.append("logo_image", logoFile);
    if (faviconFile) formData.append("favicon_image", faviconFile);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, {
        method: "POST",
        // Do not set Content-Type header manually when sending FormData, browser will do it with boundary
        body: formData,
      });
      
      if (res.ok) {
        alert("Atelier details & branding updated successfully!");
        loadAllData();
      } else {
        alert("Failed to update settings.");
      }
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Atelier Details & Branding</h3>
      </div>

      <form onSubmit={saveSettings} className="bg-cream/20 p-8 rounded-2xl border border-dark/5 space-y-8">
        
        {/* Branding Section */}
        <div>
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2"><i className="fas fa-paint-brush text-gold"></i> Brand Identity</h4>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3 bg-white p-5 rounded-2xl border border-dark/10">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider block">Main Website Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-dark/5 rounded-xl border-2 border-dashed border-dark/20 flex flex-col items-center justify-center overflow-hidden">
                  {logoPreview ? (
                    <img src={logoPreview.startsWith("blob") ? logoPreview : `${process.env.NEXT_PUBLIC_API_URL}${logoPreview}`} alt="Logo" className="max-w-full max-h-full object-contain p-2" />
                  ) : (
                    <i className="fas fa-image text-2xl text-dark/20"></i>
                  )}
                </div>
                <div>
                  <input type="file" accept="image/*" id="logo_image" onChange={handleLogoChange} className="hidden" />
                  <label htmlFor="logo_image" className="bg-white border border-dark/10 text-dark px-4 py-2 rounded-full text-xs font-semibold cursor-pointer hover:bg-dark/5 transition inline-block">
                    Upload Logo
                  </label>
                  <p className="text-[10px] text-dark/40 mt-1">Recommended: 400x100px PNG transparent</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 bg-white p-5 rounded-2xl border border-dark/10">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider block">Website Favicon</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-dark/5 rounded-xl border-2 border-dashed border-dark/20 flex flex-col items-center justify-center overflow-hidden">
                  {faviconPreview ? (
                    <img src={faviconPreview.startsWith("blob") ? faviconPreview : `${process.env.NEXT_PUBLIC_API_URL}${faviconPreview}`} alt="Favicon" className="w-full h-full object-cover" />
                  ) : (
                    <i className="fas fa-star text-xl text-dark/20"></i>
                  )}
                </div>
                <div>
                  <input type="file" accept="image/*" id="favicon_image" onChange={handleFaviconChange} className="hidden" />
                  <label htmlFor="favicon_image" className="bg-white border border-dark/10 text-dark px-4 py-2 rounded-full text-xs font-semibold cursor-pointer hover:bg-dark/5 transition inline-block">
                    Upload Favicon
                  </label>
                  <p className="text-[10px] text-dark/40 mt-1">Recommended: 64x64px square icon</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-dark/5" />

        {/* Contact Info Section */}
        <div className="space-y-6">
          <h4 className="font-bold text-lg flex items-center gap-2"><i className="fas fa-address-book text-gold"></i> Contact Information</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">Contact Email</label>
              <input type="email" value={settingsForm.contact_email} onChange={(e) => setSettingsForm({ ...settingsForm, contact_email: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">Contact Phone</label>
              <input type="text" value={settingsForm.contact_phone} onChange={(e) => setSettingsForm({ ...settingsForm, contact_phone: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">Physical Address</label>
            <textarea rows="2" value={settingsForm.address} onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })} className="w-full bg-white border border-dark/10 rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors"></textarea>
          </div>
        </div>

        <hr className="border-dark/5" />

        {/* Social Media Section */}
        <div className="space-y-6">
          <h4 className="font-bold text-lg flex items-center gap-2"><i className="fas fa-share-alt text-gold"></i> Social Handles</h4>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">Instagram URL</label>
              <input type="url" value={settingsForm.instagram_url} onChange={(e) => setSettingsForm({ ...settingsForm, instagram_url: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">Facebook URL</label>
              <input type="url" value={settingsForm.facebook_url} onChange={(e) => setSettingsForm({ ...settingsForm, facebook_url: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-dark/60 uppercase tracking-wider">YouTube URL</label>
              <input type="url" value={settingsForm.youtube_url} onChange={(e) => setSettingsForm({ ...settingsForm, youtube_url: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" className="bg-dark text-cream rounded-full px-8 py-3 text-sm font-bold shadow-xl hover:bg-black hover:-translate-y-0.5 transition-all flex items-center gap-2">
            <i className="fas fa-save"></i> Save All Details
          </button>
        </div>
      </form>
    </div>
  );
}
