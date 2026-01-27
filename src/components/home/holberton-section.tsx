"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Globe, Users, Award } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "First in Middle East",
    description: "The pioneering Holberton program in the region",
  },
  {
    icon: Users,
    title: "Project-Based Learning",
    description: "Hands-on experience with real-world projects",
  },
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Globally recognized curriculum and certification",
  },
];

const highlights = [
  "Full-stack software engineering curriculum",
  "9-month intensive foundational program",
  "No prior coding experience required",
  "Career support and job placement assistance",
];

export function HolbertonSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary-foreground text-sm font-medium border border-primary/30">
              <Award className="w-4 h-4" />
              <span>Featured Program</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Holberton Academy
              <span className="block text-primary mt-2">
                Foundational Software Engineering Path
              </span>
            </h2>

            <p className="text-lg text-gray-300 max-w-xl">
              Join the world&apos;s first Holberton Academy program in the
              Middle East. Our comprehensive curriculum prepares you for a
              successful career in software engineering through project-based
              learning and peer collaboration.
            </p>

            <div className="grid gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-200">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" asChild>
                <Link href="/academies/holberton">
                  Apply Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                <Link href="/academies/holberton">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Stats Card */}
            <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm text-white/80">Completion Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">2,500+</div>
                  <div className="text-sm text-white/80">Graduates</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">92%</div>
                  <div className="text-sm text-white/80">Employed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HolbertonSection;
