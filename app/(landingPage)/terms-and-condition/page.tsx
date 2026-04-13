"use client";

import { useGetLegalContentQuery } from "@/redux/features/api/admin/adminLegalSettingsApi";
import { Loader2 } from "lucide-react";
import LivePreview from "@/components/editor/LivePreview";

const TermsAndConditionPage = () => {
  const { data: legalResponse, isLoading, error } = useGetLegalContentQuery("terms-of-service");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>
        <p className="text-red-500">Error loading content. Please try again later.</p>
      </div>
    );
  }

  return (
    <main className="bg-slate-50/50 min-h-screen pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 text-lg">
            Last updated: {legalResponse?.data?.last_published_at ? new Date(legalResponse.data.last_published_at).toLocaleDateString() : "Recently"}
          </p>
        </div>

        <LivePreview 
          content={legalResponse?.data?.content || ""} 
          showHeader={false} 
          showFooter={false}
          className="shadow-xl"
        />
      </div>
    </main>
  );
};

export default TermsAndConditionPage;