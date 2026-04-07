import { useGetOverallPassRateQuery } from '@/redux/features/api/admin/adminDashboardApi';
import { WalletCards } from 'lucide-react';

const OverallPassCard = () => {
      const { data, isLoading } = useGetOverallPassRateQuery();

  const passRate = data?.data?.data?.pass_rate ?? 0;
  return (
     <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col gap-2">
      
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Free & Trial Users
        </p>

        <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-amber-50 text-amber-600">
          <WalletCards size={16} />
        </div>
      </div>

      <p className="text-2xl font-bold text-slate-800">
        {isLoading ? "..." : `${passRate}%`}
      </p>

    </div>
  )
}

export default OverallPassCard