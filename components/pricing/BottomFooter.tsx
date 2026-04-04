import { Globe, Mail } from "lucide-react";
import Image from "next/image";

const BottomFooter = () => {
  return (
    <div className="bg-white border-t border-border py-5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm  text-muted-foreground">
        {/* Left: Logo + Brand */}
        <div className="flex items-center gap-2">
          <Image
            src="/footer-logo.svg"
            alt="Email Icon"
            width={20}
            height={20}
          />
          <span className="font-bold text-foreground">NursePrep Pro</span>
        </div>

        {/* Center: Copyright */}
        <div className="text-center md:text-left">
          © 2024 NursePrep Pro. All rights reserved.
          <span className="hidden md:inline">
            {" "}
            NCLEX-RN® is a registered trademark of NCSBN.
          </span>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            aria-label="Website"
            className="hover:text-foreground fill-gray-400 transition-colors"
          >
            <Globe className="w-5 h-5 " />
          </a>
          <a
            href="mailto:support@nursepreppro.com"
            aria-label="Email"
            className="hover:text-foreground transition-colors fill-gray-400"
          >
            <Mail className="w-5 h-5 " />
          </a>
        </div>
      </div>
    </div>
  );
};

export default BottomFooter;
