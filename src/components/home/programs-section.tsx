"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Trophy, Target, Rocket } from "lucide-react";

const programs = [
  {
    id: 1,
    title: "Leadership in Tech",
    description:
      "Develop leadership skills essential for managing tech teams and projects.",
    duration: "2 weeks",
    format: "Hybrid",
    highlight: "Executive Track",
    icon: "👔",
  },
  {
    id: 2,
    title: "DevOps Fundamentals",
    description:
      "Learn CI/CD pipelines, containerization, and infrastructure automation.",
    duration: "3 weeks",
    format: "Online",
    highlight: "In-Demand Skills",
    icon: "⚙️",
  },
  {
    id: 3,
    title: "Blockchain Development",
    description: "Build decentralized applications and smart contracts on Ethereum.",
    duration: "3 weeks",
    format: "In-Person",
    highlight: "Emerging Tech",
    icon: "🔗",
  },
  {
    id: 4,
    title: "UI/UX Design Sprint",
    description:
      "Master user-centered design principles and create stunning interfaces.",
    duration: "2 weeks",
    format: "Hybrid",
    highlight: "Creative Track",
    icon: "🎨",
  },
];

const features = [
  {
    icon: Zap,
    title: "Intensive Learning",
    description: "1-3 weeks of focused, practical training",
  },
  {
    icon: Trophy,
    title: "Certifications",
    description: "Industry-recognized credentials",
  },
  {
    icon: Target,
    title: "Hands-On Projects",
    description: "Real-world applications and case studies",
  },
  {
    icon: Rocket,
    title: "Career Boost",
    description: "Accelerate your professional growth",
  },
];

export function ProgramsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            Short-Term Programs
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Intensive Professional Programs
          </h2>
          <p className="text-lg text-muted-foreground">
            Compact 1-3 week programs designed for working professionals.
            Practical skills, competitive learning environments, and immediate
            application.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Programs List */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {programs.map((program) => (
            <div
              key={program.id}
              className="group bg-white rounded-xl border-2 border-transparent hover:border-primary p-6 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{program.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {program.highlight}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {program.format}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">
                      Duration: {program.duration}
                    </span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/programs/${program.id}`}>
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/programs">
              Explore All Programs
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ProgramsSection;
