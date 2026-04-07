"use client";

import EditProfileForm from "@/components/user/practice/Editprofileform";
import ProfileFooter from "@/components/user/practice/Profilefooter";
import ProfileHero from "@/components/user/practice/Profilehero";
import SubscriptionManagement from "@/components/user/practice/Subscriptionmanagement";
import SupportResources from "@/components/user/practice/Supportresources ";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { data: profileResponse, isLoading, error } = useGetProfileQuery();
  const user = profileResponse?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <p className="text-red-500 font-semibold mb-2">Error loading profile</p>
        <p className="text-gray-500 text-sm">Please try again later or contact support.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto">
      <ProfileHero user={user} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
        <EditProfileForm user={user} />
        <SubscriptionManagement />
      </div>

      <SupportResources />

      {/* Footer — logout + version */}
      <ProfileFooter />
    </div>
  );
}
