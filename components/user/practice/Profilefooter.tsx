import { LogOut } from "lucide-react";

export default function ProfileFooter() {
  return (
    <div className="flex flex-col items-center gap-3 pt-2 pb-8">
        {/* <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl border bg-[#FEE2E2] border-red-200 text-red-500 text-sm font-semibold hover:bg-red-50 transition-colors">
          <LogOut size={15} />
          Logout Account
        </button> */}
      <div className="text-center">
        <p className="text-[10px] text-slate-300">
          NursePrep Pro v2.4.1 Build 2025
        </p>
        <p className="text-[10px] text-slate-300">
          © 2024 NursePrep Pro. All rights reserved.
        </p>
      </div>
    </div>
  );
}
