import React, { useState, useEffect } from "react";

export default function MobileAppTab({ initialData, onSaveSuccess }) {
  const [appForm, setAppForm] = useState({
    app_section_title: "Learn on the go with our mobile app",
    app_section_desc: "Access digital sketching resources, critique feeds, live streaming runway events, and off-line video lessons right from your iOS or Android device.",
    app_store_url: "",
    play_store_url: "",
    app_mockup_image: "",
    app_footer_text: "Scan QR in your dashboard to download — 4.9 ★ learner rating",
  });
  const [appMockupFile, setAppMockupFile] = useState(null);
  const [appMockupPreview, setAppMockupPreview] = useState(null);

  // Sync with initial data when it changes
  useEffect(() => {
    if (initialData) {
      setAppForm(prev => ({
        ...prev,
        app_section_title: initialData.app_section_title || prev.app_section_title,
        app_section_desc: initialData.app_section_desc || prev.app_section_desc,
        app_store_url: initialData.app_store_url || "",
        play_store_url: initialData.play_store_url || "",
        app_mockup_image: initialData.app_mockup_image || "",
        app_footer_text: initialData.app_footer_text || prev.app_footer_text,
      }));
    }
  }, [initialData]);

  const handleAppMockupChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAppMockupFile(file);
      setAppMockupPreview(URL.createObjectURL(file));
    } else {
      setAppMockupFile(null);
      setAppMockupPreview(null);
    }
  };

  const saveAppSettings = async (e) => {
    e.preventDefault();
    try {
      let mockupPath = appForm.app_mockup_image || "";
      // If a new file is selected, upload it first
      if (appMockupFile) {
        const uploadData = new FormData();
        uploadData.append('app_mockup_image', appMockupFile);
        const uploadRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + '/api/upload-app-mockup', {
          method: 'POST',
          body: uploadData,
        });
        if (!uploadRes.ok) {
          throw new Error('Failed to upload mockup image');
        }
        const uploadJson = await uploadRes.json();
        mockupPath = uploadJson.path || mockupPath;
      }

      // Prepare settings payload as JSON
      const payload = {
        app_section_title: appForm.app_section_title || "",
        app_section_desc: appForm.app_section_desc || "",
        app_store_url: appForm.app_store_url || "",
        play_store_url: appForm.play_store_url || "",
        app_mockup_image: mockupPath,
        app_footer_text: appForm.app_footer_text || "",
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}` + '/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('✅ Mobile App section updated successfully!');
        setAppMockupFile(null);
        setAppMockupPreview(null);
        if (onSaveSuccess) onSaveSuccess();
      } else {
        const err = await res.text();
        alert('❌ Failed to save settings: ' + err);
      }
    } catch (e) {
      alert('❌ Error: ' + e.message);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="font-serif text-2xl font-bold text-dark">Mobile App Settings</h3>
        <p className="text-sm text-dark/60 mt-1">Configure the mobile app promotion section on the homepage.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-dark/5 overflow-hidden">
        <form onSubmit={saveAppSettings} className="p-6 md:p-8 space-y-8">
          
          {/* Text Content */}
          <div className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
            <h4 className="font-bold text-sm text-dark uppercase tracking-wide">Section Content</h4>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-dark/70 uppercase">Section Title</label>
                <input
                  type="text"
                  required
                  value={appForm.app_section_title}
                  onChange={(e) => setAppForm({ ...appForm, app_section_title: e.target.value })}
                  className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
                  placeholder="Learn on the go with our mobile app"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-dark/70 uppercase">Description Text</label>
                <textarea
                  required
                  value={appForm.app_section_desc}
                  onChange={(e) => setAppForm({ ...appForm, app_section_desc: e.target.value })}
                  className="w-full bg-white border border-dark/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-gold h-24 resize-none"
                  placeholder="Access digital sketching resources..."
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-dark/70 uppercase">Footer Text (under buttons)</label>
                <input
                  type="text"
                  value={appForm.app_footer_text}
                  onChange={(e) => setAppForm({ ...appForm, app_footer_text: e.target.value })}
                  className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
                  placeholder="Scan QR in your dashboard to download — 4.9 ★ learner rating"
                />
              </div>
            </div>
          </div>

          {/* Store Links */}
          <div className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
            <h4 className="font-bold text-sm text-dark uppercase tracking-wide">App Store Links</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-dark/70 uppercase">
                  <i className="fab fa-apple mr-1"></i> App Store URL (iOS)
                </label>
                <input
                  type="url"
                  value={appForm.app_store_url}
                  onChange={(e) => setAppForm({ ...appForm, app_store_url: e.target.value })}
                  className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
                  placeholder="https://apps.apple.com/app/your-app"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-dark/70 uppercase">
                  <i className="fab fa-google-play mr-1"></i> Play Store URL (Android)
                </label>
                <input
                  type="url"
                  value={appForm.play_store_url}
                  onChange={(e) => setAppForm({ ...appForm, play_store_url: e.target.value })}
                  className="w-full bg-white border border-dark/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
                  placeholder="https://play.google.com/store/apps/details?id=yourapp"
                />
              </div>
            </div>
            <p className="text-xs text-dark/40">These URLs open when visitors click the App Store / Google Play buttons on the homepage.</p>
          </div>

          {/* Mockup Image */}
          <div className="bg-cream/20 p-6 rounded-2xl border border-dark/5 space-y-4">
            <h4 className="font-bold text-sm text-dark uppercase tracking-wide">Phone Mockup Image</h4>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-dark/70 uppercase">Mockup Image Upload</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleAppMockupChange}
                className="w-full text-sm text-dark/60 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-gold file:text-dark hover:file:bg-[#b0884b] transition cursor-pointer"
              />
              <p className="text-xs text-dark/40 mt-1">Leave empty to keep the existing mockup. Recommended: Transparent PNG (300x550).</p>
            </div>

            {(appMockupPreview || appForm.app_mockup_image) && (
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-dark/70 uppercase">Preview</p>
                <img
                  src={appMockupPreview || (appForm.app_mockup_image.startsWith("http") ? appForm.app_mockup_image : `${process.env.NEXT_PUBLIC_API_URL}${appForm.app_mockup_image}`)}
                  alt="App Mockup Preview"
                  className="h-40 w-auto rounded-2xl shadow border-4 border-white object-contain bg-dark/5"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="bg-gold text-dark rounded-full px-8 py-2.5 text-sm font-bold shadow-md hover:bg-[#b0884b] transition flex items-center gap-2"
          >
            <i className="fas fa-save"></i> Save Mobile App Settings
          </button>
        </form>
      </div>
    </div>
  );
}
