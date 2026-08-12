import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
	title: { absolute: "NCLEX Prep Help Center & Student Support | NursesPrep" },
	description: "Find quick answers about your NursesPrep account, password resets, practice sessions, troubleshooting, and NCLEX prep support for RN and LPN students.",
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
						Quick answers for accounts and common issues.
					</p>
				</header>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Common Questions</h2>
					<div className="space-y-4 text-sm text-slate-600 leading-relaxed">
						<div>
							<p className="font-semibold text-slate-800">How do I reset my password?</p>
							<p>
								Use the <Link href="/forgot-password" className="text-primary font-semibold hover:underline">Forgot Password</Link> option.
							</p>
						</div>

						<div>
							<p className="font-semibold text-slate-800">How do I resume an unfinished session?</p>
							<p>
								If you have a session in progress, you’ll see “Resume Practice” on your dashboard.
							</p>
						</div>

						<div>
							<p className="font-semibold text-slate-800">Troubleshooting</p>
							<ul className="list-disc pl-5 mt-2 space-y-1">
								<li>Close and reopen the app if it feels stuck.</li>
								<li>Make sure your internet connection is stable when submitting.</li>
								<li>If access looks wrong, sign out and sign in again.</li>
							</ul>
						</div>
					</div>
				</section>

				<section className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 mb-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Policies</h2>
					<p className="text-sm text-slate-600 leading-relaxed">
						<Link href="/privacy-policy" className="text-primary font-semibold hover:underline">Privacy Policy</Link> and{" "}
						<Link href="/terms-and-condition" className="text-primary font-semibold hover:underline">Terms of Service</Link>.
					</p>
				</section>

				<section className="rounded-2xl border border-slate-100 bg-white shadow-sm p-6">
					<h2 className="text-lg font-bold text-slate-900 mb-2">Contact</h2>
					<p className="text-sm text-slate-600 leading-relaxed">
						Support email:{" "}
						<a
							href="mailto:support@nursesprep.com"
							className="font-semibold text-slate-800 hover:underline"
						>
							support@nursesprep.com
						</a>
					</p>
					<p className="text-xs text-slate-500 mt-2">
						Include your device type (iOS/Android/Web) and a short description of the issue.
					</p>
				</section>
			</div>

			<div className="mt-16">
				<Footer />
			</div>
		</main>
	);
}
