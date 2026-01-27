"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Send, CheckCircle } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 border-2 border-white rounded-full" />
        <div className="absolute bottom-10 left-10 w-48 h-48 border-2 border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Mail className="w-10 h-10 text-white" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            اشترك في النشرة البريدية
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            كن أول من يعرف عن المعسكرات والبرامج الجديدة، والفعاليات القادمة،
            والفرص الحصرية
          </p>

          {/* Form */}
          {isSubmitted ? (
            <div className="bg-white/20 rounded-2xl p-6 max-w-md mx-auto">
              <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">
                شكراً لاشتراكك!
              </h3>
              <p className="text-white/80">
                سنرسل لك آخر الأخبار والتحديثات قريباً
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 text-right"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 h-12 px-8"
                >
                  <Send className="w-4 h-4 ml-2" />
                  اشترك
                </Button>
              </div>
              <p className="text-white/60 text-sm mt-4">
                نحترم خصوصيتك ولن نشارك بريدك مع أي طرف ثالث
              </p>
            </form>
          )}

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">50,000+</div>
              <div className="text-white/70 text-sm">مشترك</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">4</div>
              <div className="text-white/70 text-sm">نشرات شهرياً</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">98%</div>
              <div className="text-white/70 text-sm">نسبة الرضا</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsletterSection;
