"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, Mail, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Password reset requested for:", email);
    setIsSubmitting(false);
    setIsSuccess(true);

    // Start countdown for resend link
    let timer = 60;
    const interval = setInterval(() => {
      timer--;
      setCountdown(timer);
      if (timer === 0) {
        clearInterval(interval);
        setCanResend(true);
      }
    }, 1000);
  };

  const handleResend = () => {
    setIsSubmitting(true);
    setIsSuccess(false);
    setCanResend(false);
    setCountdown(60);

    // Simulate resend
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Restart countdown
      let timer = 60;
      const interval = setInterval(() => {
        timer--;
        setCountdown(timer);
        if (timer === 0) {
          clearInterval(interval);
          setCanResend(true);
        }
      }, 1000);
    }, 2000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
      <div className="w-full max-w-md">
        <Card className="shadow-purple border-purple-100">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-purple">
              <GraduationCap className="w-9 h-9 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold">
                {isSuccess ? "تم إرسال الرابط" : "نسيت كلمة المرور؟"}
              </CardTitle>
              <CardDescription className="text-base mt-2">
                {isSuccess
                  ? "تحقق من بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة المرور"
                  : "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور"}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {!isSuccess ? (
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
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  size="lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      إرسال رابط إعادة التعيين
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-9 h-9 text-green-600" />
                  </div>
                </div>

                <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
                  <p className="text-sm text-center">
                    تم إرسال رابط إعادة تعيين كلمة المرور إلى:
                    <br />
                    <span className="font-semibold">{email}</span>
                  </p>
                </div>

                <div className="text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    لم تستلم الرابط؟
                  </p>
                  {canResend ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleResend}
                      disabled={isSubmitting}
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                          جاري الإرسال...
                        </>
                      ) : (
                        "إعادة الإرسال"
                      )}
                    </Button>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      يمكنك إعادة الإرسال خلال {countdown} ثانية
                    </p>
                  )}
                </div>

                <Button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setCanResend(false);
                    setCountdown(60);
                  }}
                  variant="outline"
                  className="w-full"
                  size="lg"
                >
                  تجربة بريد إلكتروني آخر
                </Button>
              </div>
            )}

            <div className="text-center">
              <Link
                href="/login"
                className="inline-flex items-center text-sm text-purple-600 hover:text-purple-700 hover:underline font-medium"
              >
                <ArrowRight className="w-4 h-4 ml-1" />
                العودة لتسجيل الدخول
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
