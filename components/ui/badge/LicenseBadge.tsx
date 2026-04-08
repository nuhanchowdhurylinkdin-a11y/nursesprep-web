export function LicenseBadge({ type }: { type: string }) {
  const displayType = type.toUpperCase().includes("RN") ? "RN" : "LPN";
  return (
    <span className={`text-[10px] font-bold w-fit px-2 py-0.5 rounded-md border
      ${displayType === "RN"
        ? "bg-blue-50 text-blue-600 border-blue-100"
        : "bg-purple-50 text-purple-600 border-purple-100"}`}>
      {displayType}
    </span>
  );
}