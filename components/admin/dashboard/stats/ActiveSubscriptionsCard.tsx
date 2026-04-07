import { useGetActiveSubscriptionsCountQuery } from "@/redux/features/api/admin/adminDashboardApi";
import { Wallet } from "lucide-react";

const ActiveSubscriptionsCard = () => {
  const { data, isLoading } = useGetActiveSubscriptionsCountQuery();

  const count = data?.data?.count ?? 0;

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col gap-2">
      
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Active Subscriptions
        </p>

        <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600">
          <Wallet size={16} />
        </div>
      </div>

      <p className="text-2xl font-bold text-slate-800">
        {isLoading ? "..." : count}
      </p>

    </div>
  );
};

export default ActiveSubscriptionsCard;