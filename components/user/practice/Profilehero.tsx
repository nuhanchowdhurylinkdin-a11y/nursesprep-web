import React from "react";
import { Camera, GraduationCap, Star, Calendar } from "lucide-react";
import Image from "next/image";
import { User } from "@/types/user";

interface ProfileHeroProps {
  user?: User;
}

export default function ProfileHero({ user }: ProfileHeroProps) {
  const activeSubscription = user?.subscriptions?.find((s) => s.is_active);
  const planName = activeSubscription?.plan?.name || "Free";
  const memberSince = user?.created_at ? new Date(user.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Jan 2024";

  const stats = [
    {
      icon: GraduationCap,
      label: "License",
      value: user?.license_type?.license_name || "N/A",
      iconBg: "bg-blue-50",
      iconColor: "text-primary",
      fill: "fill-primary ",
    },
    {
      icon: Star,
      label: "Plan",
      value: planName,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-500",
      fill: "",
    },
    {
      icon: Calendar,
      label: "Member Since",
      value: memberSince,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      fill: "",
    },
  ];

  return (
    <div className=" rounded-3xl   overflow-hidden text-center">
      {/* Top Background Gradient */}
      <div className="h-28 relative">
        {/* Avatar */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="relative">
            <div className="w-28 xl:w-36 h-28 md:h-36 rounded-full overflow-hidden border-4 border-zinc-100 shadow-xl  flex items-center justify-center">
              <Image
                src={user?.avatar_url || "/avatars/profile.svg"}
                alt="Avatar"
                width={220}
                height={220}
              />
            </div>

            {/* Edit Avatar Button */}
            {/* <button className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-primary/90 cursor-pointer border-2 border-white  shadow-md flex items-center justify-center hover:bg-primary active:scale-95">
              <Camera size={16} className="text-white" />
            </button> */}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="pt-16 pb-8 px-6 text-center">
        {/* Name & Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          {user?.fullName || "Loading..."} {user?.license_type?.license_name ? `, ${user.license_type.license_name}` : ""}
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {user?.email || "loading@example.com"}
        </p>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {stats.map(
            ({ icon: Icon, label, value, iconBg, iconColor, fill }, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl px-4 py-5 shadow-sm hover:shadow transition-all duration-200 flex flex-col items-center gap-2"
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center ${iconBg}`}
                >
                  <Icon size={20} className={`${fill} ${iconColor}`} />
                </div>
                <div className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                    {label}
                  </p>
                  <p className="font-semibold text-gray-900 text-sm mt-0.5">
                    {value}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
