"use client";

import React from "react";
import { Users, Handshake, Award, TrendingUp } from "lucide-react";

const stats = [
  {
    value: "1.6M+",
    label: "إجمالي المسجلين",
    description: "متدرب ومتدربة",
    icon: Users,
  },
  {
    value: "60+",
    label: "الشراكات العالمية",
    description: "مع رواد الصناعة",
    icon: Handshake,
  },
  {
    value: "80%",
    label: "نسبة التوظيف",
    description: "لخريجي المعسكرات",
    icon: TrendingUp,
  },
  {
    value: "50+",
    label: "الشهادات المعتمدة",
    description: "اعتمادات دولية",
    icon: Award,
  },
];

export function StatsSection() {
  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 border-2 border-white rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/4 w-48 h-48 border-2 border-white rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            أرقامنا تتحدث عنا
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            نفخر بالإنجازات التي حققناها مع شركائنا ومتدربينا في رحلة التحول الرقمي
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 text-center border border-white/20 hover:bg-white/20 transition-colors"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-white mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-white/70">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
