"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText, Download, ArrowLeft } from "lucide-react";

export function AnnualReportSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-8 md:p-12 lg:p-16">
          {/* Background Decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6">
                <FileText className="w-4 h-4" />
                <span>التقرير السنوي</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                التقرير السنوي 2024
              </h2>

              <p className="text-white/80 text-lg mb-8 max-w-lg">
                اكتشف إنجازاتنا وتأثيرنا في مجال التعليم التقني خلال العام الماضي.
                تعرف على قصص النجاح والشراكات الجديدة والخطط المستقبلية.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                  asChild
                >
                  <Link href="/annual-report">
                    <Download className="w-5 h-5 ml-2" />
                    تحميل التقرير
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/about">
                    معرفة المزيد
                    <ArrowLeft className="w-5 h-5 mr-2 rtl-flip" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Visual */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Report Preview */}
                <div className="w-64 h-80 bg-white rounded-2xl shadow-2xl transform rotate-3 p-6">
                  <div className="w-20 h-20 gradient-primary rounded-xl flex items-center justify-center mb-4">
                    <span className="text-white text-3xl font-bold">أصيل</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded-full w-3/4" />
                    <div className="h-3 bg-gray-200 rounded-full w-1/2" />
                    <div className="h-3 bg-gray-200 rounded-full w-2/3" />
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="bg-purple-100 rounded-lg p-3 text-center">
                      <div className="text-xl font-bold text-primary">1.6M+</div>
                      <div className="text-xs text-muted-foreground">مسجل</div>
                    </div>
                    <div className="bg-blue-100 rounded-lg p-3 text-center">
                      <div className="text-xl font-bold text-blue-600">60+</div>
                      <div className="text-xs text-muted-foreground">شريك</div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/20 rounded-full" />
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnnualReportSection;
