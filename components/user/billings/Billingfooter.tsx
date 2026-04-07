export default function BillingFooter() {
  return (
    <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 pb-6 border-t border-slate-100">
      <p className="text-[11px] text-slate-400">
        Need help with your subscription?{" "}
        <a href="#" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
          Contact Billing Support
        </a>
      </p>
      <div className="flex items-center gap-4">
        {["Terms of Service", "Privacy Policy", "Refund Policy"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}