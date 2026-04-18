"use client";

import React, { useState, useEffect, useRef } from "react";
import { User as UserIcon, Save, Mail, Award, Camera, X, Loader2, Key } from "lucide-react";
import toast from "react-hot-toast";
import { User } from "@/types/user";
import { 
  useUpdateProfileMutation, 
  useRequestEmailChangeMutation, 
  useVerifyEmailChangeMutation,
  useDeleteMeMutation
} from "@/redux/features/api/auth/authApi";
import Image from "next/image";
import ProfileOtpModal from "../profile/ProfileOtpModal";
import ProfileEmailChangeModal from "../profile/ProfileEmailChangeModal";
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import { useCreateCheckoutSessionMutation } from "@/redux/features/api/user/paymentApi";
import { useGetActivePlansQuery } from "@/redux/features/api/admin/adminSubscriptonApi";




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

  // usage example

  const { data: categoriesTopics } = useGetCategoriesTopicsQuery();
  const licenses = categoriesTopics?.data?.licenses || [];

  const [createCheckoutSession, { isLoading: isCheckoutLoading }] = useCreateCheckoutSessionMutation();


const handleCheckout = async (planId: string) => {
  try {
    const res = await createCheckoutSession({ planId }).unwrap();

    if (res.success) {
      window.location.href = res.data.checkout_url;
    }
  } catch (error) {
    console.error("Checkout session failed", error);
  }
};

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
  const [deleteMe] = useDeleteMeMutation();
  
  const [isSaved, setIsSaved] = useState(false);

  const handleAccountDelete = async () => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-bold text-slate-800 leading-relaxed">
          Are you sure you want to delete your account? <br/>
          <span className="text-red-500 font-medium italic">This action is permanent and cannot be undone.</span>
        </p>
        <div className="flex items-center justify-end gap-2 text-xs">
           <button 
             onClick={() => toast.dismiss(t.id)}
             className="px-3 py-1.5 font-bold text-slate-400 hover:text-slate-600 transition-colors"
           >
             Cancel
           </button>
           <button 
             onClick={async () => {
               toast.dismiss(t.id);
               try {
                 await deleteMe().unwrap();
                 toast.success("Account deleted successfully");
                 // Refresh or logout logic would go here, usually baseApi handles tags
                 window.location.href = "/login";
               } catch (error: any) {
                 toast.error(error?.data?.message || "Failed to delete account");
               }
             }}
             className="px-4 py-1.5 font-bold bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-sm transition-colors"
           >
             Yes, Delete
           </button>
        </div>
      </div>
    ), { duration: 6000, position: "top-center", style: { minWidth: '320px' } });
  };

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
            <UserIcon size={22} className="text-primary" />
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
              className="px-4 py-2 cursor-pointer text-sm font-semibold text-primary hover:text-blue-700 transition-colors"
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
              {licenses.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.license_name}</option>
              ))}

            </select>
            <div className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">▼</div>
          </div>
        </div>

        {/* 2FA Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
           <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-sm cursor-pointer">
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
              className={`w-12 h-6 cursor-pointer rounded-full transition-colors relative ${form.is_2fa_enabled ? 'bg-primary' : 'bg-slate-300'}`}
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
            disabled:opacity-70 cursor-pointer disabled:cursor-not-allowed`}
        >
          {isSaving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
          {isSaving ? "Saving Changes..." : isSaved ? "Changes Saved Successfully!" : "Save Changes"}
        </button>
      </form>

      <div className="mt-10 pt-8 border-t border-red-50">
        <h3 className="text-sm font-bold text-red-600 mb-1">Danger Zone</h3>
        <p className="text-xs text-slate-400 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
        <button 
          onClick={handleAccountDelete}
          className="text-xs font-bold text-red-500 hover:text-red-700 hover:bg-red-50 transition-all px-4 py-2 rounded-xl border border-red-100"
        >
          Permanently Delete My Account
        </button>
      </div>

      {/* Email Change Request Modal */}
      {showEmailModal && (
        <ProfileEmailChangeModal password={password} setPassword={setPassword} setShowEmailModal={setShowEmailModal} newEmail={newEmail} handleRequestEmailChange={handleRequestEmailChange} setNewEmail={setNewEmail} isRequestingEmail={isRequestingEmail} />
      )}

      {/* OTP Verification Modal */}
      {showOtpModal && (
        < ProfileOtpModal  setShowOtpModal={setShowOtpModal} newEmail={newEmail} handleVerifyEmail={handleVerifyEmail} otp={otp} setOtp={setOtp} isVerifyingEmail={isVerifyingEmail} setShowEmailModal={setShowEmailModal}  />
      )}
    </div>
  );
}
