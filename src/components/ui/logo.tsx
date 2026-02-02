"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
}

export function Logo({ size = "md", showText = true, className }: LogoProps) {
  const sizes = {
    sm: { icon: "w-8 h-8", text: "text-base", subtext: "text-[10px]" },
    md: { icon: "w-10 h-10", text: "text-lg", subtext: "text-xs" },
    lg: { icon: "w-14 h-14", text: "text-2xl", subtext: "text-sm" },
    xl: { icon: "w-20 h-20", text: "text-xl", subtext: "text-xs" },
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Aseel Academy Logo */}
      <div className={cn("relative", sizes[size].icon)}>
        <Image
          src="/Aseel_logo.png"
          alt="Aseel Academy Logo"
          width={100}
          height={100}
          className="w-full h-full object-contain"
          priority
          style={{
            filter: 'brightness(0) saturate(100%) invert(35%) sepia(98%) saturate(1523%) hue-rotate(243deg) brightness(92%) contrast(93%)'
          }}
        />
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
    <div className={cn("relative w-8 h-8", className)}>
      <Image
        src="/Aseel_logo.png"
        alt="Aseel Academy"
        width={32}
        height={32}
        className="w-full h-full object-contain"
        style={{
          filter: 'brightness(0) saturate(100%) invert(35%) sepia(98%) saturate(1523%) hue-rotate(243deg) brightness(92%) contrast(93%)'
        }}
      />
    </div>
  );
}

export default Logo;
