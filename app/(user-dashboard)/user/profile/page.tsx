import EditProfileForm from "@/components/user/practice/Editprofileform";
import LicensePath from "@/components/user/practice/Licensepath";
import ProfileFooter from "@/components/user/practice/Profilefooter";
import ProfileHero from "@/components/user/practice/Profilehero";
import SubscriptionManagement from "@/components/user/practice/Subscriptionmanagement";
import SupportResources from "@/components/user/practice/Supportresources ";

export default function ProfilePage() {
  return (
    <div className=" mx-auto">
      {/* Hero — centered avatar, name, stats */}
      <ProfileHero />

      {/* Two-column grid for main content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
        {/* Left column */}
        <EditProfileForm />
        <SubscriptionManagement />
      </div>

      <SupportResources />

      {/* Footer — logout + version */}
      <ProfileFooter />
    </div>
  );
}
