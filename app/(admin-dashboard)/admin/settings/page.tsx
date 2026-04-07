"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  User as UserIcon, Lock, Settings2, Camera, ShieldCheck,
  Bell, LogOut, ChevronRight, Save, X, Activity, Loader2, Mail,
} from "lucide-react";
import Input from "@/components/ui/Input";
import { ToggleCheck } from "@/components/ui/ToggleCheck";
import { 
  useGetProfileQuery, 
  useUpdateProfileMutation, 
  useChangePasswordMutation,
  useRequestEmailChangeMutation,
  useVerifyEmailChangeMutation,
} from "@/redux/features/api/auth/authApi";
import toast from "react-hot-toast";
import ProfileEmailChangeModal from "@/components/user/profile/ProfileEmailChangeModal";
import ProfileOtpModal from "@/components/user/profile/ProfileOtpModal";
import Image from "next/image";

// ─── Left Panel ───────────────────────────────────────────────────────────────
function ProfileSidebar({ user, onAvatarChange, isUpdating }: { user: any; onAvatarChange: (file: File) => void; isUpdating: boolean }) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onAvatarChange(file);
    }
  };

  return (
    <aside className="flex flex-col gap-4">
      {/* Avatar card */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-6 py-6 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm flex items-center justify-center bg-slate-50">
            {user?.avatar_url ? (
               <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-2xl font-bold text-slate-500">
                {user?.fullName?.charAt(0) || "A"}
              </div>
            )}
          </div>
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUpdating}
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {isUpdating ? <Loader2 size={10} className="text-white animate-spin" /> : <Camera size={12} className="text-white" />}
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
        </div>
        <h2 className="text-base font-bold text-slate-800">{user?.fullName || "Admin User"}</h2>
        <p className="text-xs text-slate-400 mb-3">{user?.email || "admin@example.com"}</p>
        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full uppercase tracking-wider">
          {user?.role || "Super Admin"}
        </span>

        <div className="grid grid-cols-2 gap-4 w-full mt-5 pt-4 border-t border-slate-100">
          <div className="text-center">
            <p className="text-sm font-bold text-slate-800">Active</p>
            <p className="text-[10px] text-slate-400">Status</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-slate-800">{user?.is_2fa_enabled ? "ON" : "OFF"}</p>
            <p className="text-[10px] text-slate-400">Security</p>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Account Quick Links</p>
        <div className="flex flex-col gap-0.5">
          {[
            { icon: ShieldCheck, label: "Login Activity", color: "text-slate-600", href: "#" },
            { icon: Bell, label: "Notification Log", color: "text-slate-600", href: "#" },
          ].map(({ icon: Icon, label, color, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
            >
              <Icon size={14} className={`${color} group-hover:text-blue-500 transition-colors`} />
              <span className="text-xs font-medium text-slate-600 group-hover:text-blue-600 transition-colors">{label}</span>
            </Link>
          ))}
          <button className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-red-50 transition-colors group">
            <LogOut size={14} className="text-red-500" />
            <span className="text-xs font-semibold text-red-500">Logout Session</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── Section Card wrapper ─────────────────────────────────────────────────────
function SectionCard({ icon: Icon, title, children }: {
  icon: React.ElementType; title: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-6 py-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
          <Icon size={15} className="text-blue-600" />
        </div>
        <h2 className="text-sm md:text-lg font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminSettingsPage() {
  const { data: profileData, isLoading: isProfileLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [changePassword, { isLoading: isChangingPass }] = useChangePasswordMutation();
  const [requestEmailChange, { isLoading: isRequestingEmail }] = useRequestEmailChangeMutation();
  const [verifyEmailChange, { isLoading: isVerifyingEmail }] = useVerifyEmailChangeMutation();

  const user = profileData?.data;

  const [personalForm, setPersonalForm] = useState({
    fullName: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [saved, setSaved] = useState(false);

  // Email change states
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [emailPass, setEmailPass] = useState("");
  const [otp, setOtp] = useState("");

  useEffect(() => {
    if (user) {
      setPersonalForm({
        fullName: user.fullName || "",
      });
    }
  }, [user]);

  const handleAvatarChange = async (file: File) => {
    const formData = new FormData();
    formData.append("avatar", file);
    try {
      await updateProfile(formData).unwrap();
      toast.success("Avatar updated!");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to upload avatar");
    }
  };

  const handleSaveProfile = async () => {
    const formData = new FormData();
    formData.append("fullName", personalForm.fullName);
    try {
      await updateProfile(formData).unwrap();
      setSaved(true);
      toast.success("Profile saved!");
      setTimeout(() => setSaved(false), 2500);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    try {
      await changePassword({
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
        confirmPassword: passwordForm.confirmPassword,
      }).unwrap();
      toast.success("Password changed successfully!");
      setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to change password");
    }
  };

  const handleRequestEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await requestEmailChange({ newEmail, password: emailPass }).unwrap();
      toast.success("OTP sent to your new email.");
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
    } catch (error: any) {
      toast.error(error?.data?.message || "Invalid OTP");
    }
  };

  if (isProfileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/admin" className="hover:text-blue-600 transition-colors">Dashboard</Link>
        <ChevronRight size={12} />
        <span className="text-slate-600 font-medium">Profile Settings</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] gap-5">
        <ProfileSidebar user={user} onAvatarChange={handleAvatarChange} isUpdating={isUpdating} />

        {/* Right: Forms */}
        <div className="flex flex-col gap-5">

          {/* Personal Info */}
          <SectionCard icon={UserIcon} title="Personal Information">
            <div className="flex flex-col gap-4">
              <Input 
                label="Full Name" 
                value={personalForm.fullName} 
                onChange={(e) => setPersonalForm({ fullName: e.target.value })} 
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Email Address</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-slate-400 text-sm cursor-not-allowed h-[42px]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowEmailModal(true)}
                      className="px-4 cursor-pointer py-2 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-2xl transition-colors"
                    >
                      Change
                    </button>
                  </div>
                </div>
                <Input label="Phone Number" value="+1 (555) 0123-4567" readOnly className="bg-slate-50 text-slate-400 cursor-not-allowed" />
              </div>
            </div>
          </SectionCard>

          {/* Security */}
          <form onSubmit={handleChangePassword}>
            <SectionCard icon={Lock} title="Security & Password">
              <div className="flex flex-col gap-4">
                <Input 
                  label="Current Password" 
                  placeholder="Enter current password"
                  type="password" 
                  autoComplete="current-password"
                  value={passwordForm.oldPassword} 
                  onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })} 
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input 
                    label="New Password" 
                    placeholder="Enter new password"
                    type="password" 
                    autoComplete="new-password"
                    value={passwordForm.newPassword} 
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} 
                  />
                  <Input 
                    label="Confirm New Password" 
                    placeholder="Confirm new password"
                    type="password" 
                    autoComplete="new-password"
                    value={passwordForm.confirmPassword} 
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} 
                  />
                </div>
                <div className="flex justify-end mt-2">
                  <button
                    type="submit"
                    disabled={isChangingPass}
                    className="px-5 py-2 text-sm font-bold bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all disabled:opacity-70 flex items-center gap-2"
                  >
                    {isChangingPass && <Loader2 size={14} className="animate-spin" />}
                    Update Password
                  </button>
                </div>
              </div>
            </SectionCard>
          </form>

          {/* System Preferences */}
          <SectionCard icon={Settings2} title="System Preferences">
            <div className="flex flex-col gap-4">
              <ToggleCheck
                label="Email Notifications"
                description="Receive alerts for failed payment attempts and billing issues."
                defaultChecked
              />
              <ToggleCheck
                label="Daily System Reports"
                description="A summarized health report of the application performance every morning."
              />
            </div>
          </SectionCard>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-1 pb-2">
            <button className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all">
              Discard Changes
            </button>
            <button
              onClick={handleSaveProfile}
              disabled={isUpdating}
              className={`flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-sm
                ${saved ? "bg-emerald-600 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"} 
                disabled:opacity-70`}
            >
              {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              {saved ? "Saved Successfully!" : "Save Profile Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-4 border-t border-slate-100">
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 mb-0.5">
          <ShieldCheck size={12} className="text-slate-300" />
          NursePrep Pro Secure Portal
        </div>
        <p className="text-[11px] text-slate-300">© 2024 NursePrep Pro Administrative Console. All rights reserved.</p>
      </div>

      {/* Modals */}
      {showEmailModal && (
        <ProfileEmailChangeModal 
          newEmail={newEmail} setNewEmail={setNewEmail} 
          password={emailPass} setPassword={setEmailPass}
          isRequestingEmail={isRequestingEmail}
          setShowEmailModal={setShowEmailModal}
          handleRequestEmailChange={handleRequestEmailChange}
        />
      )}
      {showOtpModal && (
        <ProfileOtpModal 
          otp={otp} setOtp={setOtp}
          isVerifyingEmail={isVerifyingEmail}
          setShowOtpModal={setShowOtpModal}
          handleVerifyEmail={handleVerifyEmail}
          newEmail={newEmail}
          setShowEmailModal={setShowEmailModal}
        />
      )}
    </div>
  );
}
