"use client";
import React, { useState, useEffect } from "react";
import { useAdminContext } from "../layout";

export default function AdminBanner() {
  const { data, loadAllData } = useAdminContext();
  const { banners } = data;

  const [selectedBanner, setSelectedBanner] = useState(null);
  const [bannerForm, setBannerForm] = useState({
    title: "", subtitle: "", sale_price: "", original_price: "",
    discount_label: "", button_text: "", is_active: true
  });
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);

  useEffect(() => {
    if (banners && banners.length > 0) {
      setSelectedBanner(banners[0]);
      setBannerForm(banners[0]);
    }
  }, [banners]);

  const handleBannerChange = (e) => {
    const file = e.target.files[0];
    setBannerFile(file);
    setBannerPreview(file ? URL.createObjectURL(file) : null);
  };

  const saveBanner = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", bannerForm.title || "");
    formData.append("subtitle", bannerForm.subtitle || "");
    formData.append("sale_price", bannerForm.sale_price || "");
    formData.append("original_price", bannerForm.original_price || "");
    formData.append("discount_label", bannerForm.discount_label || "");
    formData.append("button_text", bannerForm.button_text || "");
    formData.append("is_active", bannerForm.is_active ? "1" : "0");

    if (bannerFile) {
      formData.append("image", bannerFile);
    }

    const isUpdate = !!selectedBanner;
    if (isUpdate) {
      formData.append("_method", "PUT");
    }

    const url = isUpdate
      ? `${process.env.NEXT_PUBLIC_API_URL}/api/banners/${selectedBanner.id}`
      : `${process.env.NEXT_PUBLIC_API_URL}/api/banners`;

    const res = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Banner saved successfully!");
      setBannerFile(null);
      setBannerPreview(null);
      loadAllData();
    } else {
      alert("Failed to save banner. Check console for details.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Hero Banner Management</h3>
      </div>

      <form onSubmit={saveBanner} className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
        <h4 className="font-bold text-sm text-dark">Update Banner</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Banner Headline</label>
            <input type="text" required value={bannerForm.title} onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Discount Tagline</label>
            <input type="text" value={bannerForm.discount_label} onChange={(e) => setBannerForm({ ...bannerForm, discount_label: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="🔥 limited time offer — 45% off" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-dark/50 uppercase">Subtext Description</label>
          <textarea rows="3" required value={bannerForm.subtitle} onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })} className="w-full bg-white border border-dark/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none"></textarea>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Banner Image</label>
            <input type="file" accept="image/*" onChange={handleBannerChange} className="w-full bg-white border border-dark/10 rounded-full px-4 py-1.5 text-xs focus:outline-none" />
          </div>
          {bannerPreview ? (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-dark/50 uppercase">New Image Preview</label>
              <div className="flex items-center">
                <img src={bannerPreview} alt="New Banner" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm mr-2" />
                <button type="button" onClick={() => { setBannerFile(null); setBannerPreview(null); }} className="text-red-600 hover:text-red-800">✕</button>
              </div>
            </div>
          ) : bannerForm.image_path ? (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-dark/50 uppercase">Current Image Preview</label>
              <img src={bannerForm.image_path.startsWith("http") ? bannerForm.image_path : `${process.env.NEXT_PUBLIC_API_URL}${bannerForm.image_path}`} alt="Current Banner" className="h-12 w-auto rounded object-cover border border-dark/10 shadow-sm" />
            </div>
          ) : null}
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Sale Price</label>
            <input type="text" value={bannerForm.sale_price} onChange={(e) => setBannerForm({ ...bannerForm, sale_price: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="$497" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-dark/50 uppercase">Original Price</label>
            <input type="text" value={bannerForm.original_price} onChange={(e) => setBannerForm({ ...bannerForm, original_price: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="$890" />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-[10px] font-bold text-dark/50 uppercase">CTA Button Text</label>
            <input type="text" value={bannerForm.button_text} onChange={(e) => setBannerForm({ ...bannerForm, button_text: e.target.value })} className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none" placeholder="Secure spot — 45% OFF" />
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-gold text-dark rounded-full px-6 py-2 text-xs font-bold hover:bg-[#b0884b] transition">
            Save Layout Changes
          </button>
        </div>
      </form>
    </div>
  );
}
