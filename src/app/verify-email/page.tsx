"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  GraduationCap,
  ShieldCheck,
  ArrowLeft,
  CheckCircle,
  Loader2,
  RefreshCw
} from "lucide-react";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [canResend, setCanResend] = useState(false);
  const [countdown, setCountdown] = useState(120);
  const [resendAttempts, setResendAttempts] = useState(0);
  const inputRefs = Array(6).fill(null).map(() => React.useRef<HTMLInputElement>(null));

  // Handle countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (!canResend && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [countdown, canResend]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs[0].current) {
      inputRefs[0].current.focus();
    }
  }, []);

  const handleInputChange = (index: number, value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/[^0-9]/g, "");

    const newCode = [...code];
    newCode[index] = numericValue.slice(-1); // Keep only the last digit
    setCode(newCode);
    setError("");

    // Move to next input
    if (numericValue && index < 5 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === "Backspace" && !code[index] && index > 0 && inputRefs[index - 1].current) {
      inputRefs[index - 1].current.focus();
    }

    // Handle left arrow
    if (e.key === "ArrowLeft" && index > 0 && inputRefs[index - 1].current) {
      inputRefs[index - 1].current.focus();
    }

    // Handle right arrow
    if (e.key === "ArrowRight" && index < 5 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const numericData = pastedData.replace(/[^0-9]/g, "");

    if (numericData.length > 0) {
      const newCode = [...code];
      for (let i = 0; i < 6; i++) {
        newCode[i] = numericData[i] || "";
      }
      setCode(newCode);

      // Focus the last filled input or the next empty one
      const lastIndex = Math.min(numericData.length - 1, 5);
      if (inputRefs[lastIndex].current) {
        inputRefs[lastIndex].current.focus();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const verificationCode = code.join("");

    if (verificationCode.length !== 6) {
      setError("الرجاء إدخال رمز التحقق المكون من 6 أرقام");
      return;
    }

    setIsSubmitting(true);
    setError("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // For demo, accept code "123456"
    if (verificationCode === "123456") {
      setIsSuccess(true);
    } else {
      setError("رمز التحقق غير صالح");
    }

    setIsSubmitting(false);
  };

  const handleResend = async () => {
    if (resendAttempts >= 3) {
      setError("تجاوزت الحد الأقصى لمحاولات إعادة الإرسال. يرجى التواصل مع الدعم.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setCode(["", "", "", "", "", ""]);

    // Simulate resend
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setCanResend(false);
    setCountdown(120);
    setResendAttempts((prev) => prev + 1);

    // Refocus first input
    if (inputRefs[0].current) {
      inputRefs[0].current.focus();
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
        <div className="w-full max-w-md">
          <Card className="shadow-purple border-green-100">
            <CardHeader className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">تم التحقق بنجاح!</CardTitle>
                <CardDescription className="text-base mt-2">
                  تم التحقق من بريدك الإلكتروني بنجاح. حسابك جاهز للاستخدام.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Link href="/dashboard" className="block">
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  size="lg"
                >
                  الانتقال إلى لوحة التحكم
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
      <div className="w-full max-w-md">
        <Card className="shadow-purple border-purple-100">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-purple">
              <GraduationCap className="w-9 h-9 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold">التحقق من البريد الإلكتروني</CardTitle>
              <CardDescription className="text-base mt-2">
                أدخل رمز التحقق المكون من 6 أرقام المرسل إلى بريدك الإلكتروني
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-purple-900">للتجربة</p>
                  <p className="text-purple-700 mt-1">استخدم الرمز: <span className="font-mono font-bold">123456</span></p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-center">
                  رمز التحقق
                </label>
                <div className="flex justify-center gap-2" dir="ltr">
                  {code.map((digit, index) => (
                    <Input
                      key={index}
                      ref={inputRefs[index]}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className={`w-12 h-12 text-center text-2xl font-bold ${
                        error ? "border-red-500 focus:border-red-500" : ""
                      }`}
                      required
                    />
                  ))}
                </div>
                {error && (
                  <p className="text-sm text-red-600 text-center">{error}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || code.some((d) => d === "")}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    جاري التحقق...
                  </>
                ) : (
                  <>
                    تحقق من الرمز
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                لم تستلم الرمز؟
              </p>
              {canResend ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleResend}
                  disabled={isSubmitting || resendAttempts >= 3}
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 ml-2" />
                      إعادة إرسال الرمز
                    </>
                  )}
                </Button>
              ) : (
                <p className="text-sm text-muted-foreground">
                  يمكنك إعادة الإرسال خلال {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, "0")}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                المحاولات المتبقية: {3 - resendAttempts}
              </p>
            </div>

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
