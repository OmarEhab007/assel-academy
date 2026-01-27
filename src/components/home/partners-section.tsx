"use client";

import React from "react";
import { MicrosoftIcon, IbmIcon } from "@/components/icons/brand-icons";
import {
  SiApple,
  SiAmazonwebservices,
  SiGoogle,
  SiMeta,
  SiOracle,
  SiSap,
  SiCisco,
  SiIntel,
} from "react-icons/si";

const partners = [
  { name: "Apple", icon: SiApple, color: "#000000" },
  { name: "Microsoft", icon: MicrosoftIcon, color: "#00A4EF" },
  { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
  { name: "Google", icon: SiGoogle, color: "#4285F4" },
  { name: "Meta", icon: SiMeta, color: "#0081FB" },
  { name: "IBM", icon: IbmIcon, color: "#0F62FE" },
  { name: "Oracle", icon: SiOracle, color: "#F80000" },
  { name: "SAP", icon: SiSap, color: "#0FAAFF" },
  { name: "Cisco", icon: SiCisco, color: "#1BA0D7" },
  { name: "Intel", icon: SiIntel, color: "#0071C5" },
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
              className="flex items-center justify-center min-w-[150px] px-8 py-4 mx-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow group"
            >
              <partner.icon
                className="w-8 h-8 mr-3 transition-all grayscale group-hover:grayscale-0"
                style={{ color: partner.color }}
              />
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
