"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Tent, BookOpen, Users, ArrowLeft } from "lucide-react";

const programs = [
  {
    title: "المعسكرات",
    description: "معسكرات تدريبية مكثفة في أحدث التقنيات",
    icon: Tent,
    href: "/bootcamps",
    count: "25+",
    color: "from-purple-500 to-purple-700",
    bgColor: "bg-purple-50",
  },
  {
    title: "البرامج",
    description: "برامج تعليمية متكاملة طويلة المدى",
    icon: BookOpen,
    href: "/programs",
    count: "40+",
    color: "from-blue-500 to-blue-700",
    bgColor: "bg-blue-50",
  },
  {
    title: "اللقاءات",
    description: "فعاليات وورش عمل تفاعلية",
    icon: Users,
    href: "/meetups",
    count: "100+",
    color: "from-green-500 to-green-700",
    bgColor: "bg-green-50",
  },
];

export function ProgramCardsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((program) => (
            <Link key={program.title} href={program.href}>
              <Card className="group card-hover border-0 shadow-soft h-full overflow-hidden">
                <CardContent className="p-0">
                  <div className={`${program.bgColor} p-6`}>
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center shadow-lg`}
                      >
                        <program.icon className="w-7 h-7 text-white" />
                      </div>
                      <span className="text-3xl font-bold text-gradient-primary">
                        {program.count}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {program.description}
                    </p>
                    <div className="flex items-center text-primary text-sm font-medium">
                      <span>استكشف المزيد</span>
                      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-2 transition-transform rtl-flip" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProgramCardsSection;
