"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Count Up Hook
const useCountUp = (end: number, duration = 2) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [end, duration]);

  return count;
};

const StatsAndTestimonials = () => {
  const stats = [
    { value: 99.2, label: "Pass Rate", suffix: "%" },
    { value: 150, label: "Students Helped", suffix: "k+" },
    { value: 5000, label: "Questions", suffix: "+" },
    { value: 24, label: "Expert Support", suffix: "/7" },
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
    <section className="bg-primary text-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20">
          {stats.map((stat, index) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const count = useCountUp(stat.value);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold tracking-tighter mb-2">
                  {stat.value === 99.2
                    ? `${count.toFixed(1)}${stat.suffix}`
                    : `${count}${stat.suffix}`}
                </div>
                <div className="text-blue-200 text-lg font-medium">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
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
                  <div className="text-blue-200 text-sm ">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsAndTestimonials;
