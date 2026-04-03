
import Button from "@/components/ui/Button";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="pt-16 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-muted px-4 py-1.5 rounded-full text-sm text-muted-foreground">
            <span className="text-blue-600">●</span>
            Updated for 2024 NCLEX Standards
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-foreground leading-tight">
            Pass Your <span className="text-primary">LPN or RN</span> Exam With{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Confidence
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-lg">
            Practice real NCLEX-style questions with adaptive learning technology 
            designed to identify your weaknesses and turn them into strengths.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="primary" 
              size="lg"
              href="/signup"
            >
              Start Free Trial
            </Button>

            <Button 
              variant="outline" 
              size="lg"
              href="/pricing"
            >
              View Pricing
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                <Image src="/avatars/student1.jpg" alt="Student" width={32} height={32} />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                <Image src="/avatars/student2.jpg" alt="Student" width={32} height={32} />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                <Image src="/avatars/student3.jpg" alt="Student" width={32} height={32} />
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Joined by <span className="font-semibold text-foreground">15,000+</span> nursing students this month
            </div>
          </div>
        </div>

        {/* Right Image + Progress */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-border">
            <Image
              src="/nurse-hero.jpg" 
              alt="Nurse studying"
              width={600}
              height={500}
              className="w-full object-cover"
              priority
            />
            
            {/* Practice Progress Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-border">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">Practice Progress</span>
                <span className="font-semibold text-primary">84%</span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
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