export function StatusToggle({
  checked,
  onChange,
  disabled = false,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      className={`relative w-10 h-6 rounded-full transition-colors shrink-0
        ${checked ? "bg-primary" : "bg-slate-200"}
        disabled:cursor-not-allowed disabled:opacity-60`}
    >
      <span
        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform
          ${checked ? "translate-x-4" : "translate-x-0"}`}
      />
    </button>
  );
}
