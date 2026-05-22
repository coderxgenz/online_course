"use client";
import React from "react";
import { useAdminContext } from "../layout";
import MobileAppTab from "../components/MobileAppTab";

export default function AdminMobileApp() {
  const { data, loadAllData } = useAdminContext();
  const { settings } = data;

  return (
    <MobileAppTab initialData={settings} onSaveSuccess={loadAllData} />
  );
}
