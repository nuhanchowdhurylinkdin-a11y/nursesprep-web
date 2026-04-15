import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
	title: "Help Center - NursePrep Pro",
	description: "Support, subscriptions, troubleshooting, and FAQs for NursePrep Pro.",
};

export default function HelpCenterPage() {
	return (
		<main className="bg-slate-50/50 min-h-screen pt-12 pb-24">
			<div className="max-w-4xl mx-auto px-6">
				<header className="mb-10">
					<h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-3">
						Help Center
					</h1>
					<p className="text-slate-500 text-lg">
						Find quick answers about accounts, subscriptions, and using NursePrep Pro.
					</p>
				</header>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Getting Started</h2>
					<ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
						<li>
							<span className="font-semibold text-slate-800">Practice:</span> Choose a category and topic, then start a session.
						</li>
						<li>
							<span className="font-semibold text-slate-800">Exams:</span> Pick an exam and start a timed simulation.
						</li>
						<li>
							<span className="font-semibold text-slate-800">History:</span> Review past results and detailed analysis to improve.
						</li>
					</ul>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Account & Login</h2>
					<div className="space-y-3 text-sm text-slate-600 leading-relaxed">
						<p>
							If you can’t log in, try resetting your password from the <Link href="/login" className="text-primary font-semibold hover:underline">Login</Link> page.
						</p>
						<p>
							If you used Apple/Google sign-in (when available), make sure you’re using the same method you originally registered with.
						</p>
					</div>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Resume Practice</h2>
					<p className="text-sm text-slate-600 leading-relaxed">
						If you started a session and didn’t finish it, you may see a “Resume Practice” button in your dashboard.
						It will take you back to your in‑progress session.
					</p>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Subscriptions & Billing</h2>
					<div className="space-y-4 text-sm text-slate-600 leading-relaxed">
						<p>
							If you subscribed through the App Store (iOS) or Google Play (Android), billing and cancellation are managed by Apple/Google.
						</p>

						<div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
							<p className="text-slate-800 font-semibold mb-2">Cancel on iPhone/iPad (App Store)</p>
							<ol className="list-decimal pl-5 space-y-1">
								<li>Open <span className="font-semibold">Settings</span></li>
								<li>Tap your <span className="font-semibold">Apple ID</span></li>
								<li>Tap <span className="font-semibold">Subscriptions</span></li>
								<li>Select NursePrep Pro and choose <span className="font-semibold">Cancel</span></li>
							</ol>
						</div>

						<div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
							<p className="text-slate-800 font-semibold mb-2">Cancel on Android (Google Play)</p>
							<ol className="list-decimal pl-5 space-y-1">
								<li>Open the <span className="font-semibold">Google Play Store</span></li>
								<li>Tap your profile icon</li>
								<li>Go to <span className="font-semibold">Payments & subscriptions</span> → <span className="font-semibold">Subscriptions</span></li>
								<li>Select NursePrep Pro and choose <span className="font-semibold">Cancel</span></li>
							</ol>
						</div>

						<p className="text-xs text-slate-500">
							Tip: If you want to avoid renewal charges, cancel at least 24 hours before the end of the current period.
						</p>
					</div>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Refunds</h2>
					<div className="space-y-3 text-sm text-slate-600 leading-relaxed">
						<p>
							Refund eligibility depends on where you purchased your subscription.
						</p>
						<ul className="list-disc pl-5 space-y-1">
							<li>
								<span className="font-semibold text-slate-800">App Store purchases:</span> request a refund through Apple.
							</li>
							<li>
								<span className="font-semibold text-slate-800">Google Play purchases:</span> request a refund through Google Play.
							</li>
						</ul>
						<p className="text-xs text-slate-500">
							We can help troubleshoot access issues, but we cannot directly issue App Store/Google Play refunds.
						</p>
					</div>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Troubleshooting</h2>
					<ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
						<li>
							<span className="font-semibold text-slate-800">App feels stuck or not updating:</span> close and reopen the app, then try again.
						</li>
						<li>
							<span className="font-semibold text-slate-800">Session didn’t save:</span> ensure you have a stable internet connection before submitting.
						</li>
						<li>
							<span className="font-semibold text-slate-800">Can’t access premium features:</span> confirm your subscription is active in App Store/Google Play and sign out/in.
						</li>
					</ul>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-10">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Privacy & Terms</h2>
					<p className="text-sm text-slate-600 leading-relaxed">
						Read our policies here: <Link href="/privacy-policy" className="text-primary font-semibold hover:underline">Privacy Policy</Link> and{" "}
						<Link href="/terms-and-condition" className="text-primary font-semibold hover:underline">Terms of Service</Link>.
					</p>
				</section>

				<section className="rounded-2xl border border-slate-100 bg-white shadow-sm p-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Contact Support</h2>
					<div className="space-y-2 text-sm text-slate-600 leading-relaxed">
						<p>
							Need help with an account, purchase, or session issue?
						</p>
						<p>
							<span className="font-semibold text-slate-800">Support email:</span> (to be added)
						</p>
						<p className="text-xs text-slate-500">
							When contacting support, include your device type (iOS/Android/Web), the date/time of the issue, and any screenshots if possible.
						</p>
					</div>
				</section>
			</div>

			<div className="mt-16">
				<Footer />
			</div>
		</main>
	);
}

