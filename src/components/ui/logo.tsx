"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export function Logo({ size = "md", showText = true, className }: LogoProps) {
  const sizes = {
    sm: { icon: "w-8 h-8", text: "text-base", subtext: "text-[10px]" },
    md: { icon: "w-10 h-10", text: "text-lg", subtext: "text-xs" },
    lg: { icon: "w-14 h-14", text: "text-2xl", subtext: "text-sm" },
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Modern Logo Icon */}
      <div className={cn("relative", sizes[size].icon)}>
        <svg
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Background with gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="50%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="accentGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Main rounded square background */}
          <rect
            x="2"
            y="2"
            width="56"
            height="56"
            rx="14"
            fill="url(#logoGradient)"
          />

          {/* Stylized "أ" (Alif) - The first letter of أصيل */}
          {/* Main vertical stroke */}
          <path
            d="M30 12 L30 42"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Hamza (ء) decoration on top */}
          <circle
            cx="30"
            cy="8"
            r="3"
            fill="white"
          />

          {/* Modern accent - diagonal lines */}
          <path
            d="M18 48 L42 48"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Decorative dots */}
          <circle cx="20" cy="28" r="3" fill="url(#accentGradient)" opacity="0.9" />
          <circle cx="40" cy="28" r="3" fill="url(#accentGradient)" opacity="0.9" />

          {/* Small accent line */}
          <path
            d="M24 36 L36 36"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "font-bold bg-gradient-to-l from-purple-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent",
              sizes[size].text
            )}
          >
            أكاديمية أصيل
          </span>
          <span
            className={cn(
              "text-muted-foreground tracking-wide",
              sizes[size].subtext
            )}
          >
            ASSEL ACADEMY
          </span>
        </div>
      )}
    </div>
  );
}

// Alternative minimal logo for small spaces
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-8 h-8", className)}
    >
      <defs>
        <linearGradient id="logoMarkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="50%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="56" height="56" rx="14" fill="url(#logoMarkGradient)" />
      <path d="M30 12 L30 42" stroke="white" strokeWidth="6" strokeLinecap="round" />
      <circle cx="30" cy="8" r="3" fill="white" />
      <path d="M18 48 L42 48" stroke="white" strokeWidth="4" strokeLinecap="round" />
      <circle cx="20" cy="28" r="3" fill="white" opacity="0.6" />
      <circle cx="40" cy="28" r="3" fill="white" opacity="0.6" />
    </svg>
  );
}

export default Logo;
