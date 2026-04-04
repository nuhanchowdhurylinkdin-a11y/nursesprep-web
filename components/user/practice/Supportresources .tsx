"use client";

import React from "react";
import {
  HelpCircle,
  CreditCard,
  BookMarked,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

const LINKS = [
  {
    icon: HelpCircle,
    label: "Help & Support Center",
    href: "/support",
  },
  {
    icon: CreditCard,
    label: "Contact Billing Support",
    href: "/support/billing",
  },
  {
    icon: BookMarked,
    label: "Knowledge Base & FAQs",
    href: "/library/knowledge-base",
  },
];

export default function SupportResources() {
  const handleChatSupport = () => {
    toast.success("Connecting you to live support...", {
      icon: "💬",
      duration: 2500,
    });
    // In real app, this would open Intercom / Crisp / custom chat widget
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb- 8">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
          <HelpCircle size={24} className="text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Support & Resources
          </h2>
          <p className="text-sm text-muted-foreground">
            Get help when you need it
          </p>
        </div>
      </div>

      {/* Support Links */}
      <div className="space-y-4 mt-4 mb-10">
        {LINKS.map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            className="group flex items-center justify-between px-6 py-5 bg-white border border-gray-100 hover:border-gray-200 rounded-2xl transition-all hover:shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
                <Icon
                  size={20}
                  className="text-gray-500 group-hover:text-primary transition-colors"
                />
              </div>
              <span className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                {label}
              </span>
            </div>
            <ChevronRight
              size={20}
              className="text-gray-400 group-hover:text-gray-600 transition-colors"
            />
          </Link>
        ))}
      </div>

      {/* Live Chat Support Card */}
      <div className="bg-linear-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8 text-center">
        <div className="mx-auto w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-sm">
          <MessageCircle size={28} className="text-blue-600" />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Need direct assistance?
        </h3>

        <p className="text-sm text-muted-foreground mb-6 max-w-65 mx-auto">
          Our support team is available Monday to Friday, 9:00 AM - 5:00 PM EST
        </p>

        <button
          onClick={handleChatSupport}
          className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 font-semibold px-6 py-3 rounded-2xl transition-all shadow-sm active:scale-[0.985]"
        >
          <MessageCircle size={18} />
          Chat with Support Now
        </button>
      </div>
    </div>
  );
}
