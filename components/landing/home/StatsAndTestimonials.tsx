import Image from "next/image";

const StatsAndTestimonials = () => {
  const stats = [
    { value: "99.2%", label: "Pass Rate" },
    { value: "150k+", label: "Students Helped" },
    { value: "5,000+", label: "Questions" },
    { value: "24/7", label: "Expert Support" },
  ];

  const testimonials = [
    {
      quote:
        "The adaptive learning engine was a game changer. It pinpointed exactly where I was struggling with Med-Surg.",
      name: "Sarah Jenkins",
      role: "RN, Class of '23",
      avatar: "/avatars/testimonial1.svg",
    },
    {
      quote:
        "I failed twice using other platforms. NursePrep Pro helped me pass on my first try with their NGN style questions.",
      name: "Michael Rivera",
      role: "LPN, Licensed 2024",
      avatar: "/avatars/testimonial2.svg",
    },
    {
      quote:
        "The rationales are so clear. It doesn't just tell you the answer; it teaches you how to think like a nurse.",
      name: "Amanda Klein",
      role: "Graduate Nurse",
      avatar: "/avatars/testimonial3.svg",
    },
  ];

  return (
    <section className="bg-primary text-white py-20">
      <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold tracking-tighter mb-2">
                {stat.value}
              </div>
              <div className="text-blue-200 text-lg font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300"
            >
              <p className="text-lg leading-relaxed mb-8 text-blue-100">
                “{testimonial.quote}”
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-blue-200 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsAndTestimonials;
