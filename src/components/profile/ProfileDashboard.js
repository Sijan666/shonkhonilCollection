"use client";

import { useEffect, useState } from "react";
import ProfileDetailsTab from "./ProfileDetailsTab";
import ProfileSidebar from "./ProfileSidebar";
import OrderHistoryTab from "./OrderHistoryTab";
import SavedAddressesTab from "./SavedAddressesTab";
import SecurityTab from "./SecurityTab";
import {
  readAccount,
  readAddresses,
  writeAddresses,
} from "./profileStorage";

const emptyProfile = {
  fullName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  preferredSize: "",
};

export default function ProfileDashboard() {
  const [profile, setProfile] = useState(emptyProfile);
  const [addresses, setAddresses] = useState([]);
  const [activeTab, setActiveTab] = useState("details");
  const [storageNotice, setStorageNotice] = useState("");

  useEffect(() => {
    const savedAccount = readAccount();
    const savedAddresses = readAddresses();

    if (savedAccount && typeof savedAccount === "object") {
      // The profile is hydrated from browser storage after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProfile({ ...emptyProfile, ...savedAccount });
    }

    setAddresses(savedAddresses);
  }, []);

  function saveProfile(updates) {
    const nextProfile = { ...profile, ...updates };
    setProfile(nextProfile);
    setStorageNotice("");
    return true;
  }

  function saveAddresses(nextAddresses) {
    const saved = writeAddresses(nextAddresses);

    if (saved) {
      setAddresses(nextAddresses);
      setStorageNotice("");
      return true;
    }

    setStorageNotice("Your browser could not save these addresses. Please try again.");
    return false;
  }

  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-7">
      <ProfileSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        profile={profile}
      />

      <div className="min-w-0 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_12px_35px_-20px_rgba(9,27,54,0.22)] sm:p-6 lg:p-8">
        {storageNotice && (
          <p
            aria-live="polite"
            className="mb-5 rounded-xl border border-[#f0d5b5] bg-[#fffaf3] px-4 py-3 text-[12px] text-[#825a24]"
          >
            {storageNotice}
          </p>
        )}
        {activeTab === "details" && (
          <ProfileDetailsTab onSave={saveProfile} profile={profile} />
        )}
        {activeTab === "orders" && <OrderHistoryTab />}
        {activeTab === "addresses" && (
          <SavedAddressesTab
            addresses={addresses}
            onSaveAddresses={saveAddresses}
          />
        )}
        {activeTab === "security" && <SecurityTab />}
      </div>
    </div>
  );
}
