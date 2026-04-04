import {
  ClipboardList,
  SquareKanban,
  BadgeCheck,
  CalendarDays,
  AlertTriangle,
  ChevronRight,
  Cpu,
  ArrowRight,
  MapPin,
  PlayCircle,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";

const stats = [
  {
    label: "Accuracy",
    value: "84.2%",
    change: "+2%",
    up: true,
    icon: (
      <SquareKanban className="fill-primary text-white rotate-180" size={32} />
    ),
  },
  {
    label: "Exams",
    value: "12",
    sub: "Total",
    icon: <ClipboardList className="fill-primary text-white" size={32} />,
  },
  {
    label: "Exam Readiness",
    value: "72%",
    change: "+5%",
    up: true,
    icon: <BadgeCheck className="fill-primary text-white" size={32} />,
  },
];

export default function PerformanceSummary() {
  return (
    <section className="flex flex-col gap-3 md:gap-5">
      <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest md:mb-3">
        Performance Summary
      </p>
      <div className="grid md:grid-cols-3 gap-3">
        {stats.map(({ label, value, change, sub, up, icon: Icon }) => (
          <div
            key={label}
            className="bg-white rounded-3xl border border-slate-100 px-8 py-5 shadow-sm flex items-center gap-6"
          >
            <div
              className={`w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center shrink-0 bg-blue-300/30 p-2}`}
            >
              {Icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-600 font-medium truncate">
                {label}
              </p>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl md:text-2xl font-bold text-slate-800">
                  {value}
                </span>
                {sub && <span className="text-sm text-slate-400">{sub}</span>}
                {change && (
                  <span
                    className={`text-sm  font-semibold ${up ? "text-emerald-500" : "text-red-500"}`}
                  >
                    {up ? "↑" : "↓"}
                    {change}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl border border-slate-100 px-8 py-3 shadow-sm flex items-center gap-6">
          <div className="w-12 h-12 md:w-18 md:h-18 rounded-3xl p-1 bg-orange-50 flex items-center justify-center shrink-0 text-2xl">
            <CalendarDays className=" text-[#F97316]" size={32} />
          </div>
          <div>
            <p className="text-xl md:text-2xl font-bold text-slate-800">
              12 Day Streak
            </p>
            <p className="text-sm  text-gray-5 text-[#4C669A]">
              Keep it up, Nurse Sarah!
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border px-8 py-4 border-slate-100  shadow-sm">
          <p className="text-sm  text-slate-400 font-medium ">
            Weekly Performance
          </p>
          <div className="flex items-center justify-between  gap-2 mb-2 ">
            <div>
              <span className="text-xl md:text-2xl font-bold text-slate-800">
                324
              </span>
              <span className="text-sm  pt-2 text-emerald-500 font-semibold">
                +12% vs last week
              </span>
            </div>
            <div>
              <Image
                src="/icons/dashboard/chart.svg"
                alt="Chart"
                width={64}
                height={64}
              />
            </div>
          </div>
          <div className="flex items-end gap-1 ">
            {[40, 55, 45, 70, 60, 80, 65].map((h, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-0.5 flex-1"
              >
                <div
                  className="w-full rounded-sm bg-blue-600"
                  style={{ height: `${(h / 80) * 100}%` }}
                />
                <span className="text-[8px] text-gray-500">
                  {["M", "T", "W", "T", "F", "S", "S"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-red-100 px-4 py-3 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="text-red-500" />
          </div>
          <div className="min-w-0">
            <p className="text-sm md:text-md xl:text-lg  font-semibold text-red-500 uppercase tracking-wider">
              Focus Needed
            </p>
            <p className="text-sm md:text-md xl:text-lg  font-bold text-slate-800">
              Pharmacology, Cardiac
            </p>
            <p className="text-[11px] text-slate-400">
              Average score: 62% (Threshold 75%)
            </p>
          </div>
        </div>
        <span className="text-sm md:text-md xl:text-lg  font-bold text-red-500 shrink-0">
          ↓5%
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="group bg-[#0F49BD] hover:bg-blue-700 text-white rounded-2xl px-5 py-6 flex items-center justify-between shadow-md transition-colors">
          <div className="text-left">
            <p className="text-sm md:text-md xl:text-lg  font-bold">
              Start Practice
            </p>
            <p className="text-[11px] text-blue-200">
              Custom focus & daily goals
            </p>
          </div>
          <div className="w-9 h-9 md:w-12 md:h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <PlayCircle size={16} className="ml-0.5" />
          </div>
        </button>
        <button className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-md transition-colors">
          <div className="text-left">
            <p className="text-sm md:text-md xl:text-lg  font-bold">
              Take Exam
            </p>
            <p className="text-[11px] text-slate-400">
              Simulated NCLEX conditions
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <Image
              src="/icons/dashboard/clock.svg"
              alt="Clock"
              width={16}
              height={16}
            />
          </div>
        </button>
      </div>
      <div className="relative bg-[#0F49BD] rounded-2xl px-6 py-5 overflow-hidden shadow-md">
        <div className="absolute -right-4 -bottom-16 -translate-y-1/2 opacity-10 pointer-events-none">
          <Image
            src="/icons/dashboard/medical-information.svg"
            alt="Smart Recommendation"
            width={90}
            height={90}
          />
        </div>
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-1">
            <Image
              src="/icons/dashboard/psychology.svg"
              alt="Smart Recommendation"
              width={12}
              height={12}
              className="text-white"
            />
            <span className="text-sm  font-semibold text-blue-200 ">
              Smart Recommendation
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">
            Targeted: Cardio Meds
          </h3>
          <p className="text-xs text-blue-100 mb-3 max-w-xs leading-relaxed">
            Based on your recent performance, we recommend focusing on
            Cardiovascular Medications today to boost your overall score by an
            estimated 4%.
          </p>
          <button className="inline-flex items-center gap-2 bg-white text-blue-700 text-xs font-semibold px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">
            <ArrowRight size={13} />
            Start 20-Question Quiz
          </button>
        </div>
      </div>
      <button className="flex items-center justify-between bg-slate-50 rounded-2xl border border-slate-100 px-4 py-3.5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0">
            <Stethoscope className="text-white" size={17} />
          </div>
          <div className="text-left">
            <p className="text-sm  font-semibold text-blue-500">
              Personalized Path
            </p>
            <p className="text-sm md:text-md xl:text-lg  font-bold text-slate-800">
              Optimize Today&apos;s Study
            </p>
          </div>
        </div>
        <ArrowRight
          size={36}
          className="text-primary bg-white border  border-white p-2 rounded-full  group-hover:text-blue-500 transition-colors"
        />
      </button>
    </section>
  );
}
