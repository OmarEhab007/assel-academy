"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Keyboard, Monitor, Headphones } from "lucide-react";
import {
  SiMeta,
  SiAmazonwebservices,
} from "react-icons/si";

export function HeroSection() {
  return (
    <section className="py-6 px-4 md:px-6 bg-slate-50">
      <div className="container mx-auto max-w-7xl">
        {/* Top Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-purple-900 via-purple-800 to-purple-900 mb-6">
          {/* Background Image Overlay */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-purple-900/70 via-purple-800/50 to-purple-900/80" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
            <Button
              size="lg"
              className="bg-white text-purple-900 hover:bg-white/90 rounded-xl px-6 order-2 md:order-1 mt-6 md:mt-0"
              asChild
            >
              <Link href="/register">
                سجل الآن
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Link>
            </Button>

            <div className="text-center md:text-right order-1 md:order-2">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
                معسكرات أصيل لحديثي التخرج
              </h2>
              <p className="text-white/80 text-lg">
                مكافآت مالية وفرص وظيفية بانتظارك!
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="bg-emerald-100 rounded-3xl p-6 md:p-8">
              <p className="text-emerald-800 text-sm md:text-base mb-4">
                عدد المسجلين في المعسكرات والبرامج حتى الآن
              </p>
              <div className="text-4xl md:text-5xl font-bold text-emerald-700">
                2,116,586
              </div>
            </div>

            {/* Holberton Card */}
            <div className="bg-gradient-to-b from-pink-100 to-pink-200 rounded-3xl p-6 overflow-hidden relative">
              {/* Top Section */}
              <div className="flex items-start justify-between mb-4">
                <Button
                  size="sm"
                  className="bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg text-xs px-3"
                  asChild
                >
                  <Link href="/academies/holberton">
                    سجل الآن
                    <ArrowLeft className="w-3 h-3 mr-1" />
                  </Link>
                </Button>
                <div className="text-right">
                  <h3 className="text-purple-800 font-bold text-lg">هولبرتون</h3>
                  <p className="text-purple-700 font-semibold text-xl">المسار التأسيسي</p>
                </div>
              </div>

              <p className="text-purple-700 text-sm text-right mb-6">
                المسار التأسيسي لأكاديمية هولبرتون العالمية الأولى في الشرق الأوسط
              </p>

              {/* Tech Devices Icons */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/60 rounded-2xl flex items-center justify-center">
                  <Keyboard className="w-8 h-8 text-slate-600" />
                </div>
                <div className="w-20 h-20 bg-white/60 rounded-2xl flex items-center justify-center">
                  <Headphones className="w-10 h-10 text-slate-600" />
                </div>
                <div className="w-16 h-16 bg-white/60 rounded-2xl flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-slate-600" />
                </div>
              </div>

              {/* Holberton Branding */}
              <div className="bg-white rounded-2xl p-4 text-center">
                <div className="text-3xl font-serif font-bold text-red-600 tracking-tight">
                  Holberton
                </div>
                <p className="text-xs text-red-500 mt-1">by Assel Academy</p>
              </div>
            </div>
          </div>

          {/* Right Column - Main Hero */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl min-h-[500px]">
            {/* Full Background Image */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-100/90 via-purple-50/80 to-purple-100/70" />

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12 flex flex-col h-full">
              {/* Main Text */}
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-purple-800 mb-2">
                  تعلم تقنيات المستقبل
                </h1>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-purple-600 mb-6">
                  في مكـانٍ واحـــد
                </h2>
                <p className="text-purple-700/80 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                  معسكرات وبرامج احترافية بالشراكة مع كبرى الجهات العالمية، لتطوير مهاراتك في مجالات التقنيات الحديثة، بمنهجية تعلم قائمة على التطبيقات العملية، ضمن بيئة تعليمية محفزة وتنافسية.
                </p>
              </div>

              {/* CTA Button */}
              <div className="text-center mb-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-purple-600 text-purple-700 hover:bg-purple-600 hover:text-white rounded-xl px-10 py-6 text-lg font-semibold"
                  asChild
                >
                  <Link href="/bootcamps">
                    ابدأ
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Link>
                </Button>
              </div>

              {/* Partner Logos */}
              <div className="mt-auto pt-8">
                <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap">
                  <SiMeta className="w-24 h-8 text-slate-600" />
                  <span className="text-2xl font-bold text-blue-600">IBM</span>
                  <span className="text-xl font-bold text-slate-700">CompTIA</span>
                  <span className="text-xl font-bold text-purple-700">CERT<span className="text-green-600">NEXUS</span></span>
                  <SiAmazonwebservices className="w-16 h-10 text-orange-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
