import Button from "@/components/ui/Button";
import { BadgeCheck } from "lucide-react";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="bg-zinc-50 pt-16 pb-20 ">
      <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        {/* Left Content */}
        <div
          className="space-y-8 
        "
        >
          <div>
            <div className="inline-flex items-center gap-2 w-full md:w-fit lg:w-full tracking-wid  bg-[#0F49BD1A] px-4 py-1.5 rounded-full text-primary font-bold text-sm  lg:text-md">
              <span className="text-primary">
                <BadgeCheck className="w-6 h-6  fill-blue-600 text-white " />
              </span>
              Updated for 2024 NCLEX Standards
            </div>

            <h1 className="text-4xl xl:text-6xl mt-1 max-w-2xs md:max-w-lg  lg:max-w-full mx-auto font-bold text-center lg:text-left tracking-normal text-foreground leading-tight ">
              Pass Your LPN or RN Exam{" "}
              <span className="text-primary">
                With <br className="hidden lg:block" />
                Confidence
              </span>{" "}
            </h1>
          </div>

          <p className=" mx-auto lg:mx-0 lg:text-xl text-muted-foreground max-w-lg">
            Practice real NCLEX-style questions with adaptive learning
            technology designed to identify your weaknesses and turn them into
            strengths.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 flex-col lg:flex-row items-center ">
            <Button
              variant="primary"
              size="lg"
              href="/signup"
              className="w-full lg:w-fit "
            >
              Start Free Trial
            </Button>

            <Button
              variant="outline"
              size="lg"
              href="/pricing"
              className="w-full lg:w-fit "
            >
              View Pricing
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="/avatars/student1.svg"
                  alt="Student"
                  width={32}
                  height={32}
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="/avatars/student2.svg"
                  alt="Student"
                  width={32}
                  height={32}
                />
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src="/avatars/student3.svg"
                  alt="Student"
                  width={32}
                  height={32}
                />
              </div>
            </div>
            <div className="text-sm  text-muted-foreground">
              Joined by{" "}
              <span className="font-semibold text-foreground">15,000+</span>{" "}
              nursing students this month
            </div>
          </div>
        </div>

        {/* Right Image + Progress */}
        <div className="relative">
          <div className="bg-zinc-200 rounded-3xl shadow-xl min-h-20 overflow-hidden border border-border">
            <Image
              src="/images/home/banner.svg"
              alt="Nurse studying"
              width={600}
              height={500}
              className="w-full object-cover p-4"
              priority
            />

            {/* Practice Progress Overlay */}
            <div className="absolute bottom-6 md:bottom-20 left-6 md:left-10 right-6 md:right-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-border">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm ">Practice Progress</span>
                <span className="font-semibold text-primary">84%</span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: "84%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
