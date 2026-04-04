"use client";

import React, { useState } from "react";
import { User, Save, Mail, Award } from "lucide-react";
import toast from "react-hot-toast";

const LICENSE_OPTIONS = [
  "Registered Nurse (RN)",
  "Licensed Practical Nurse (LPN)",
  "Nurse Practitioner (NP)",
  "Certified Nursing Assistant (CNA)",
];

export default function EditProfileForm() {
  const [form, setForm] = useState({
    fullName: "Jane Stevenson, RN",
    email: "jane.stevenson@nurseprep.pro",
    license: "Registered Nurse (RN)",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSaving(false);
    setIsSaved(true);

    toast.success("Profile updated successfully!");

    // Reset saved state after 2.5 seconds
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="bg-white  rounded-3xl border border-gray-100 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
          <User size={22} className="text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Edit Profile</h2>
          <p className="text-sm text-muted-foreground">
            Update your personal information
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            placeholder="Jane Stevenson, RN"
          />
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full pl-12 pr-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              placeholder="jane.stevenson@nurseprep.pro"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This email is used for login and receiving certificates.
          </p>
        </div>

        {/* License Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current License
          </label>
          <div className="relative">
            <Award className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={form.license}
              onChange={(e) => setForm({ ...form, license: e.target.value })}
              className="w-full pl-12 pr-10 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl appearance-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            >
              {LICENSE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">
              ▼
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          disabled={isSaving}
          className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold transition-all mt-4
            ${
              isSaved
                ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                : "bg-primary hover:bg-blue-700 text-white"
            } disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          <Save size={20} />
          {isSaving
            ? "Saving Changes..."
            : isSaved
              ? "Changes Saved Successfully!"
              : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
