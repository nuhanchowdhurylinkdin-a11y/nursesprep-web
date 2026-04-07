"use client";

import React, { useState, useEffect, useRef } from "react";
import { User as UserIcon, Save, Mail, Award, Camera, X, Loader2, Key } from "lucide-react";
import toast from "react-hot-toast";
import { User } from "@/types/user";
import { 
  useUpdateProfileMutation, 
  useRequestEmailChangeMutation, 
  useVerifyEmailChangeMutation 
} from "@/redux/features/api/auth/authApi";
import Image from "next/image";

const LICENSE_OPTIONS = [
  { id: "c94a1cde-c0f1-4b0c-84fc-391ed37a590a", label: "Registered Nurse (RN)" },
  { id: "lpn-id-here", label: "Licensed Practical Nurse (LPN)" },
];

interface EditProfileFormProps {
  user?: User;
}

export default function EditProfileForm({ user }: EditProfileFormProps) {
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    licenseId: user?.license_type?.id || "",
    is_2fa_enabled: user?.is_2fa_enabled || false,
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Email change states
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();
  const [requestEmailChange, { isLoading: isRequestingEmail }] = useRequestEmailChangeMutation();
  const [verifyEmailChange, { isLoading: isVerifyingEmail }] = useVerifyEmailChangeMutation();
  
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        fullName: user.fullName || "",
        email: user.email || "",
        licenseId: user.license_type?.id || "",
        is_2fa_enabled: user.is_2fa_enabled || false,
      });
      if (user.avatar_url) setAvatarPreview(user.avatar_url);
    }
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append("fullName", form.fullName);
    formData.append("licenseId", form.licenseId);
    formData.append("is_2fa_enabled", String(form.is_2fa_enabled));
    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    try {
      await updateProfile(formData).unwrap();
      setIsSaved(true);
      toast.success("Profile updated successfully!");
      setTimeout(() => setIsSaved(false), 2500);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  const handleRequestEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await requestEmailChange({ newEmail, password }).unwrap();
      toast.success("OTP has been sent to your new email address.");
      setShowEmailModal(false);
      setShowOtpModal(true);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to request email change");
    }
  };

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await verifyEmailChange({ otp }).unwrap();
      toast.success("Email changed successfully!");
      setShowOtpModal(false);
      setOtp("");
      setNewEmail("");
      setPassword("");
    } catch (error: any) {
      toast.error(error?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="bg-white  rounded-3xl border border-gray-100 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
            <UserIcon size={22} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Edit Profile</h2>
            <p className="text-sm text-muted-foreground">Update your personal information</p>
          </div>
        </div>

        {/* Avatar Upload */}
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-sm flex items-center justify-center bg-slate-50">
            {avatarPreview ? (
              <Image src={avatarPreview} alt="Avatar Preview" width={80} height={80} className="object-cover w-full h-full" />
            ) : (
              <UserIcon size={32} className="text-slate-300" />
            )}
          </div>
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors"
          >
            <Camera size={14} />
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*" 
          />
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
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
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={form.email}
                readOnly
                className="w-full pl-12 pr-5 py-3.5 text-gray-400 bg-gray-50 border border-gray-200 rounded-2xl cursor-not-allowed"
                placeholder="jane.stevenson@nurseprep.pro"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowEmailModal(true)}
              className="px-4 py-2 text-sm font-semibold text-primary hover:text-blue-700 transition-colors"
            >
              Change
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Verified and active</p>
        </div>

        {/* License Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Current License</label>
          <div className="relative">
            <Award className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={form.licenseId}
              onChange={(e) => setForm({ ...form, licenseId: e.target.value })}
              className="w-full pl-12 pr-10 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl appearance-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            >
              <option value="">Select License</option>
              {LICENSE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">▼</div>
          </div>
        </div>

        {/* 2FA Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
           <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-sm">
                <Key size={18} className="text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Two-Factor Authentication</p>
                <p className="text-xs text-slate-500">Add an extra layer of security</p>
              </div>
           </div>
           <button 
              type="button"
              onClick={() => setForm({ ...form, is_2fa_enabled: !form.is_2fa_enabled })}
              className={`w-12 h-6 rounded-full transition-colors relative ${form.is_2fa_enabled ? 'bg-primary' : 'bg-slate-300'}`}
           >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${form.is_2fa_enabled ? 'left-7' : 'left-1'}`} />
           </button>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          disabled={isSaving}
          className={`w-full cursor-pointer flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-semibold transition-all mt-4
            ${isSaved ? "bg-emerald-500 hover:bg-emerald-600 text-white" : "bg-primary hover:bg-blue-700 text-white"} 
            disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          {isSaving ? "Saving Changes..." : isSaved ? "Changes Saved Successfully!" : "Save Changes"}
        </button>
      </form>

      {/* Email Change Request Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowEmailModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowEmailModal(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500"><X size={20} /></button>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Change Email Address</h3>
            <p className="text-sm text-slate-500 mb-6">Enter your new email address and current password to proceed.</p>
            
            <form onSubmit={handleRequestEmailChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Email</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="new@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={isRequestingEmail}
                className="w-full py-4 rounded-2xl bg-primary hover:bg-blue-700 text-white font-semibold transition-all disabled:opacity-70"
              >
                {isRequestingEmail ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Send Verification Code"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[102] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowOtpModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowOtpModal(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500"><X size={20} /></button>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verify Email Change</h3>
            <p className="text-sm text-slate-500 mb-6">Enter the 6-digit code sent to <b>{newEmail}</b>.</p>
            
            <form onSubmit={handleVerifyEmail} className="space-y-6">
              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center text-3xl tracking-[1em] h-16 text-gray-900 bg-slate-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="000000"
                />
              </div>
              <button
                type="submit"
                disabled={isVerifyingEmail}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all disabled:opacity-70"
              >
                {isVerifyingEmail ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Confirm Change"}
              </button>
              <button 
                type="button"
                onClick={() => { setShowOtpModal(false); setShowEmailModal(true); }}
                className="w-full text-sm text-slate-400 hover:text-primary transition-colors"
              >
                Change email address
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
