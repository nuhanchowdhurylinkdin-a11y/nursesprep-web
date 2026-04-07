import { useGetCurrentMonthRevenueQuery } from "@/redux/features/api/admin/adminDashboardApi";

const RevenueCard = () => {
  const { data, isLoading } = useGetCurrentMonthRevenueQuery();

  const revenue = data?.data?.revenue ?? 0;

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col gap-2">
      
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Monthly Revenue
        </p>

        <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-purple-50 text-purple-600">
          💰
        </div>
      </div>

      <p className="text-2xl font-bold text-slate-800">
        {isLoading ? "..." : `$${revenue}`}
      </p>

    </div>
  );
};

export default RevenueCard;