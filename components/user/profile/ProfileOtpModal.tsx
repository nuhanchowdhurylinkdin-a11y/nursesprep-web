import { Loader2, X } from "lucide-react";

    interface ProfileOtpModalProps {
    setShowOtpModal: (value: boolean) => void;
    newEmail: string;
    handleVerifyEmail: (e: React.FormEvent) => void;
    otp: string;
    setOtp: (value: string) => void;
    isVerifyingEmail: boolean;
    setShowEmailModal: (value: boolean) => void;
}

const ProfileOtpModal = ({ setShowOtpModal , newEmail , handleVerifyEmail , otp , setOtp , isVerifyingEmail , setShowEmailModal}: ProfileOtpModalProps) => {
  return (
    <div className="fixed inset-0 z-[102] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowOtpModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowOtpModal(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500"><X size={20} /></button>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verify Email Change</h3>
            <p className="text-sm text-slate-500 mb-6">Enter the 6-digit code sent to <b>{newEmail}</b>.</p>
            
            <form onSubmit={handleVerifyEmail} className="space-y-6">
              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full text-center text-3xl tracking-[1em] h-16 text-gray-900 bg-slate-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="000000"
                />
              </div>
              <button
                type="submit"
                disabled={isVerifyingEmail}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all disabled:opacity-70"
              >
                {isVerifyingEmail ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Confirm Change"}
              </button>
              <button 
                type="button"
                onClick={() => { setShowOtpModal(false); setShowEmailModal(true); }}
                className="w-full text-sm text-slate-400 hover:text-primary transition-colors"
              >
                Change email address
              </button>
            </form>
          </div>
        </div>
  )
}

export default ProfileOtpModal;