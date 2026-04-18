"use client";

import { Subscription } from "@/types/user";
import { Monitor } from "lucide-react";
import toast from "react-hot-toast";

export default function BillingHistory({
  subscriptions,
}: {
  subscriptions: Subscription[];
}) {
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(new Date(dateString));
  };
  
  const handleDownloadCSV = () => {
    if (!subscriptions || subscriptions.length === 0) {
      toast.error("No billing history found.");
      return;
    }

    const headers = [
      "Invoice ID",
      "Plan",
      "Status",
      "Amount",
      "Start Date",
      "Expiry Date",
      "Created At",
    ];

    const rows = subscriptions.map((subscription)=>[
      subscription.id,
      subscription.plan?.name || "N/A",
      subscription.status,
      subscription.amount,
      subscription.start_date,
      subscription.expiry_date,
      subscription.created_at,
    ])

    const csvContent= [
      headers.join(","),
      ...rows.map((row)=> row.map(item=> `"${item}"`).join(","))
    ].join("\n")

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "billing-history.csv");

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    toast.success("CSV download successfully");
  };
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Monitor size={16} className="text-slate-500" />
          <h2 className="text-sm font-bold text-slate-800">
            Billing History
          </h2>
        </div>

        <button
          onClick={handleDownloadCSV}
          className="text-xs font-semibold cursor-pointer text-primary hover:text-blue-700 transition-colors"
        >
          Download All (CSV)
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-[3.5fr_2.5fr_2.5fr_2.5fr] gap-4 px-5 py-3 border-b border-slate-50">
          {["Date", "Invoice ID", "Amount", "Status"].map((h) => (
            <p
              key={h}
              className="text-[10px] font-semibold text-blue-500 uppercase tracking-wider"
            >
              {h}
            </p>
          ))}
        </div>

        <div className="divide-y divide-slate-50">
          {subscriptions?.map(({ created_at, id, amount, status }) => (
            <div
              key={id}
              className="grid grid-cols-[3.5fr_2.5fr_2.5fr_2.5fr] gap-4 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors"
            >
              <span className="text-xs text-slate-600">
                {formatDate(created_at)}
              </span>

              <span className="text-xs font-semibold text-blue-500">
                #{id.slice(0, 8).toUpperCase()}
              </span>

              <span className="text-xs font-bold text-slate-800">
                ${parseFloat(amount).toFixed(2)}
              </span>

              <span>
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    status === "active" ||
                    status === "trialing" ||
                    status === "Paid"
                      ? "text-emerald-600 bg-emerald-50 border-emerald-100"
                      : "text-amber-600 bg-amber-50 border-amber-100"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      status === "active" ||
                      status === "trialing" ||
                      status === "Paid"
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </span>
            </div>
          ))}

          {(!subscriptions || subscriptions.length === 0) && (
            <div className="px-5 py-8 text-center text-sm text-slate-400">
              No billing history found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}