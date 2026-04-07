import React from 'react'
import { X , Loader2 } from 'lucide-react'

interface ProfileEmailChangeModalProps {
   password : string;
   setPassword : (value: string) => void;
   setShowEmailModal : (value: boolean) => void;
   newEmail : string;
   handleRequestEmailChange : (e: React.FormEvent) => void;
   setNewEmail : (value: string) => void;
   isRequestingEmail : boolean;
}

const ProfileEmailChangeModal = ({password , setPassword , setShowEmailModal , newEmail , handleRequestEmailChange , setNewEmail ,  isRequestingEmail} : ProfileEmailChangeModalProps) => {
  return (
    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowEmailModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowEmailModal(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500"><X size={20} /></button>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Change Email Address</h3>
            <p className="text-sm text-slate-500 mb-6">Enter your new email address and current password to proceed.</p>
            
            <form onSubmit={handleRequestEmailChange} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Email</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="new@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3.5 text-gray-800 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-primary"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                disabled={isRequestingEmail}
                className="w-full py-4 rounded-2xl bg-primary hover:bg-blue-700 cursor-pointer text-white font-semibold transition-all disabled:opacity-70"
              >
                {isRequestingEmail ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Send Verification Code"}
              </button>
            </form>
          </div>
        </div>
  )
}

export default ProfileEmailChangeModal