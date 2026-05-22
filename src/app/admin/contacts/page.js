"use client";
import React from "react";
import { useAdminContext } from "../layout";

export default function AdminContacts() {
  const { data, loadAllData } = useAdminContext();
  const { contacts } = data;

  const markAsRead = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact-submissions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_read: true }),
    });
    if (res.ok) {
      loadAllData();
    }
  };

  const deleteMessage = async (id) => {
    if (!confirm("Delete this message?")) return;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact-submissions/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert("Message deleted!");
      loadAllData();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h3 className="font-serif text-2xl font-bold text-dark">Inquiries Inbox</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-dark/5 overflow-hidden">
        {contacts && contacts.length > 0 ? (
          <div className="divide-y divide-dark/5">
            {contacts.map((c) => (
              <div key={c.id} className={`p-6 transition ${c.is_read ? "bg-white" : "bg-gold/5"}`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    {!c.is_read && <span className="w-2 h-2 rounded-full bg-gold shrink-0"></span>}
                    <h5 className="font-bold text-sm text-dark">{c.name}</h5>
                    <span className="text-xs text-dark/40">{new Date(c.created_at).toLocaleDateString()}</span>
                    {c.course && (
                      <span className="bg-gold/10 text-gold border border-gold/20 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {c.course}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 shrink-0 ml-2">
                    {!c.is_read && (
                      <button onClick={() => markAsRead(c.id)} className="bg-dark text-cream rounded-full px-3 py-1 text-[10px] font-bold hover:bg-dark/80 transition">Mark Read</button>
                    )}
                    <button onClick={() => deleteMessage(c.id)} className="bg-red-50 text-red-600 rounded-full px-3 py-1 text-[10px] font-bold hover:bg-red-100 transition">Delete</button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-dark/60 mb-3">
                  {c.email && <p><i className="fas fa-envelope mr-1 text-gold"></i> {c.email}</p>}
                  {c.phone && <p><i className="fas fa-phone mr-1 text-gold"></i> {c.phone}</p>}
                </div>
                {c.message && (
                  <div className="bg-cream/20 p-4 rounded-xl text-sm text-dark/80">
                    {c.message}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-dark/40">
            <i className="fas fa-inbox text-4xl mb-3 opacity-20"></i>
            <p>Inbox is empty</p>
          </div>
        )}
      </div>
    </div>
  );
}
