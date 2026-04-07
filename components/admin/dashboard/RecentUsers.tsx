import { StatusBadge } from '@/components/ui/StatusBadge'
import { useGetRecentUsersQuery } from '@/redux/features/api/admin/adminDashboardApi'
import Link from 'next/link'

const RecentUsers = () => {
  const { data, isLoading, error } = useGetRecentUsersQuery()

  const users = data?.data || []

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
        <h2 className="text-sm md:text-lg  font-bold text-slate-800">Recent Active Users</h2>
        <Link href="/admin/users" className="text-xs md:text-lg font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          View All Users
        </Link>
      </div>

      {/* Loading */}
      {isLoading && (
        <p className="p-5 text-sm text-slate-400">Loading...</p>
      )}

      {/* Error */}
      {error && (
        <p className="p-5 text-sm text-red-500">Failed to load users</p>
      )}

      {/* Table header */}
      {!isLoading && !error && (
        <>
          <div className="grid grid-cols-[2fr_2fr_1.2fr_0.3fr] gap-4 px-5 py-2.5 border-b border-slate-50">
            {["User Name", "Email", "Status", "Last Active"].map((h) => (
              <p key={h} className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">
                {h}
              </p>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-50">
            {users.map((u) => (
              <div
                key={u.id}
                className="grid grid-cols-[2fr_2fr_1fr_1.2fr] gap-4 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors"
              >
                {/* User */}
                <div className="flex items-center gap-2.5 min-w-0">
                  {u.avatar_url ? (
                    <img
                      src={u.avatar_url}
                      alt={u.fullName}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[11px] font-bold">
                      {u.fullName?.charAt(0)}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-700 truncate">
                    {u.fullName}
                  </span>
                </div>

                {/* Email */}
                <span className="text-xs text-slate-400 truncate">{u.email}</span>

                {/* Status */}
                <StatusBadge status={u.status} />

                {/* Last Active */}
                <span className="text-xs text-slate-400 text-right">
                  {u.lastActive
                    ? new Date(u.lastActive).toLocaleString()
                    : "N/A"}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default RecentUsers;