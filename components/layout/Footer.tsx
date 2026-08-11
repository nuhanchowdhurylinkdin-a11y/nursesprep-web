import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="mx-auto max-w-[80vw] border-t border-border bg-white px-6 pb-10 pt-6 md:pt-16">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
        {/* Logo + Description */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <Image src="/images/logo.png" alt="Logo" width={160} height={200} />
          </div>
          <p className="text-muted-foreground text-sm  max-w-xs">
            Your All-in-One LPN and RN Exam Preparation Platform
            Practice. Test. Review. Pass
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
                href="/user/practice"
                className="hover:text-foreground transition-colors"
              >
                Question Bank
              </Link>
            </li>
            <li>
              <Link
                href="/user/practice"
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
                href="/"
                className="hover:text-foreground transition-colors"
              >
                Cheat Sheets
              </Link>
            </li>
            <li>
              <Link
                href="/"
                className="hover:text-foreground transition-colors"
              >
                Video Lessons
              </Link>
            </li>
            <li>
              <Link
                href="/user/library"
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
                href="#faqs"
                className="hover:text-foreground transition-colors"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/"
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
        <div>© 2024 Nurse Prep. All rights reserved.</div>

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
              className="h-5 w-5"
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
              className="h-5 w-5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
