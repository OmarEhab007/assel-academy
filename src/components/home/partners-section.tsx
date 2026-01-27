"use client";

import React from "react";

const partners = [
  { name: "Apple", logo: "🍎" },
  { name: "Microsoft", logo: "🪟" },
  { name: "AWS", logo: "☁️" },
  { name: "Google", logo: "🔍" },
  { name: "Meta", logo: "Ⓜ️" },
  { name: "IBM", logo: "💻" },
  { name: "Oracle", logo: "🔶" },
  { name: "SAP", logo: "📊" },
  { name: "Cisco", logo: "🌐" },
  { name: "Intel", logo: "🔷" },
];

export function PartnersSection() {
  return (
    <section className="py-12 bg-slate-50 border-y border-border/50 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-muted-foreground text-sm uppercase tracking-wider">
          Trusted by leading global technology companies
        </p>
      </div>

      {/* Scrolling Partners */}
      <div className="relative">
        <div className="flex animate-scroll">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[150px] px-8 py-4 mx-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mr-3">{partner.logo}</span>
              <span className="font-semibold text-gray-600">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

export default PartnersSection;
