import { useGetTotalUsersQuery } from "@/redux/features/api/admin/adminDashboardApi";
import { Users } from "lucide-react";

const TotalUsersCard = () => {
  const { data, isLoading } = useGetTotalUsersQuery();

  const totalUsers = data?.data?.totalUsers ?? 0;

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col gap-2">
      
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Total Users
        </p>

        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base bg-blue-50 text-blue-600">
          <Users size={16} />
        </div>
      </div>

      <p className="text-2xl font-bold text-slate-800">
        {isLoading ? "..." : totalUsers}
      </p>

    </div>
  );
};

export default TotalUsersCard;