import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border pt-6 md:pt-16 pb-10 max-w-[80vw] md: mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
        {/* Logo + Description */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-primary rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">N</span>
            </div>
            <span className="font-bold text-2xl tracking-tight text-foreground">
              NursePrep Pro
            </span>
          </div>
          <p className="text-muted-foreground text-sm  max-w-xs">
            The ultimate NCLEX preparation platform built by educators and
            professional nurses to ensure your success.
          </p>
        </div>

        {/* Study */}
        <div className="mx-auto ">
          <h4 className="font-semibold text-foreground mb-5">Study</h4>
          <ul className="space-y-3 text-sm  text-muted-foreground">
            <li>
              <Link
                href="/rn-prep"
                className="hover:text-foreground transition-colors"
              >
                RN Prep
              </Link>
            </li>
            <li>
              <Link
                href="/lpn-prep"
                className="hover:text-foreground transition-colors"
              >
                LPN Prep
              </Link>
            </li>
            <li>
              <Link
                href="/question-bank"
                className="hover:text-foreground transition-colors"
              >
                Question Bank
              </Link>
            </li>
            <li>
              <Link
                href="/adaptive-tests"
                className="hover:text-foreground transition-colors"
              >
                Adaptive Tests
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="mx-auto ">
          <h4 className="font-semibold text-foreground mb-5">Resources</h4>
          <ul className="space-y-3 text-sm  text-muted-foreground">
            <li>
              <Link
                href="/cheat-sheets"
                className="hover:text-foreground transition-colors"
              >
                Cheat Sheets
              </Link>
            </li>
            <li>
              <Link
                href="/video-lessons"
                className="hover:text-foreground transition-colors"
              >
                Video Lessons
              </Link>
            </li>
            <li>
              <Link
                href="/study-guide"
                className="hover:text-foreground transition-colors"
              >
                Study Guide
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-foreground transition-colors"
              >
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="mx-auto ">
          <h4 className="font-semibold text-foreground mb-5">Support</h4>
          <ul className="space-y-3 text-sm  text-muted-foreground">
            <li>
              <Link
                href="/help-center"
                className="hover:text-foreground transition-colors"
              >
                Help Center
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-foreground transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/faqs"
                className="hover:text-foreground transition-colors"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/group-discounts"
                className="hover:text-foreground transition-colors"
              >
                Group Discounts
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="mx-auto ">
          <h4 className="font-semibold text-foreground mb-5">Legal</h4>
          <ul className="space-y-3 text-sm  text-muted-foreground">
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-condition"
                className="hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/refund-policy"
                className="hover:text-foreground transition-colors"
              >
                Refund Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-16 pt-8 w-full flex flex-col md:flex-row items-center justify-between gap-6 text-sm  text-muted-foreground">
        <div>© 2024 NursePrep Pro. All rights reserved.</div>

        <div className="flex items-center gap-6">
          <a
            href="https://X.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            <Image
              src="/icons/socials/x.svg"
              alt="X Icon"
              width={20}
              height={20}
            />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            <Image
              src="/icons/socials/linkedin.svg"
              alt="LinkedIn Icon"
              width={20}
              height={20}
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
