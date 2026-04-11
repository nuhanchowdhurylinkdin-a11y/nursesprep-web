import React, { useId } from 'react';
import { motion } from 'framer-motion';

interface TabSwitcherProps<T extends string> {
  tabs: readonly T[] | T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
}

export default function TabSwitcher<T extends string>({ tabs, activeTab, onTabChange }: TabSwitcherProps<T>) {
  const layoutId = useId();

  return (
    <div className="flex items-center p-1 bg-slate-100 rounded-xl">
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`relative px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 cursor-pointer z-10
              ${
                isActive
                  ? "text-primary"
                  : "bg-transparent text-gray-500 hover:text-gray-800 hover:bg-slate-200/50"
              }`}
          >
            {isActive && (
              <motion.div
                layoutId={`active-tab-${layoutId}`}
                className="absolute inset-0 bg-white shadow-sm rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {tab}
          </button>
        );
      })}
    </div>
  );
}
