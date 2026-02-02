"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, ArrowLeft, KeyRound, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, call the password reset API here.
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
      <div className="w-full max-w-md">
        <Card className="shadow-purple border-purple-100">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-purple">
              <KeyRound className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold">استعادة كلمة المرور</CardTitle>
              <CardDescription className="text-base mt-2">
                أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    البريد الإلكتروني
                  </label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      className="pr-11 h-11 text-base"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  size="lg"
                >
                  إرسال رابط الاستعادة
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </form>
            ) : (
              <div className="rounded-xl border border-purple-100 bg-purple-50/40 p-4 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-purple-600 mx-auto" />
                <div className="text-sm font-medium">تم إرسال رابط الاستعادة</div>
                <div className="text-xs text-muted-foreground">
                  إذا كان البريد موجوداً لدينا، ستصلك رسالة خلال دقائق.
                </div>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <Link href="/login" className="text-purple-600 hover:text-purple-700 hover:underline font-medium">
                العودة لتسجيل الدخول
              </Link>
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground"
                onClick={() => router.push("/")}
              >
                العودة للرئيسية
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
