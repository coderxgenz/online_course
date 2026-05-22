"use client";
import React from "react";
import { useAdminContext } from "./layout";

export default function AdminDashboard() {
  const { stats } = useAdminContext();

  return (
    <div className="space-y-8 animate-fade-in">
      <h3 className="font-serif text-2xl font-bold text-dark">Academic Hub Overview</h3>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
          <p className="text-xs uppercase font-bold text-dark/50">Signature Modules</p>
          <p className="text-4xl font-serif font-bold text-gold">{stats.courses}</p>
          <p className="text-xs text-dark/40">Active online cohorts</p>
        </div>
        <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
          <p className="text-xs uppercase font-bold text-dark/50">Magazine Articles</p>
          <p className="text-4xl font-serif font-bold text-gold">{stats.blogs}</p>
          <p className="text-xs text-dark/40">Trend forecasting posts</p>
        </div>
        <div className="bg-cream/30 p-6 rounded-2xl border border-dark/5 space-y-2">
          <p className="text-xs uppercase font-bold text-dark/50">Graduate Works</p>
          <p className="text-4xl font-serif font-bold text-gold">{stats.studentWorks}</p>
          <p className="text-xs text-dark/40">Runway project galleries</p>
        </div>
      </div>

      <div className="bg-[#eae2d4] p-6 rounded-2xl border border-gold/10 space-y-3">
        <h4 className="font-bold text-dark flex items-center gap-2">
          <i className="fas fa-check-circle text-gold"></i> Live Environment Operational
        </h4>
        <p className="text-sm text-dark/70 leading-relaxed">
          Welcome to the École Couture Atelier dynamic panel! All modifications submitted across these tabs instantly synchronize with the front-end layout, keeping courses, blog columns, FAQ accordion, and testimonial feeds fresh and updated.
        </p>
      </div>
    </div>
  );
}
