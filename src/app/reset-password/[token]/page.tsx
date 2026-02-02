"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  GraduationCap,
  Lock,
  CheckCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  XCircle
} from "lucide-react";

export default function ResetPasswordPage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [tokenValid, setTokenValid] = useState(true);

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  // Password strength calculator
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 20;
    if (/[a-z]/.test(password)) strength += 10;
    if (/[A-Z]/.test(password)) strength += 10;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 20;
    return Math.min(strength, 100);
  };

  const passwordStrength = calculatePasswordStrength(formData.password);

  const getStrengthColor = (strength: number) => {
    if (strength < 40) return "bg-red-500";
    if (strength < 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthText = (strength: number) => {
    if (strength < 40) return "ضعيفة";
    if (strength < 70) return "متوسطة";
    return "قوية";
  };

  useEffect(() => {
    // Validate token (placeholder for actual API call)
    const validateToken = async () => {
      // Simulate token validation
      await new Promise((resolve) => setTimeout(resolve, 500));

      // For demo, assume token is valid unless it's "invalid"
      if (token === "invalid") {
        setTokenValid(false);
        setError("رابط إعادة التعيين منتهي الصلاحية أو غير صالح");
      }
    };

    validateToken();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("كلمات المرور غير متطابقة");
      return;
    }

    if (passwordStrength < 40) {
      setError("كلمة المرور ضعيفة جداً، يرجى استخدام كلمة مرور أقوى");
      return;
    }

    setIsSubmitting(true);
    setError("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Password reset with token:", token);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (!tokenValid) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
        <div className="w-full max-w-md">
          <Card className="shadow-purple border-red-100">
            <CardHeader className="text-center space-y-4">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto">
                <XCircle className="w-9 h-9 text-red-600" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">رابط غير صالح</CardTitle>
                <CardDescription className="text-base mt-2">
                  {error}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground text-center">
                ربما تم استخدام هذا الرابط من قبل، أو قد يكون قد انتهت صلاحيته.
              </p>

              <div className="space-y-3">
                <Link href="/forgot-password" className="block">
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                    size="lg"
                  >
                    طلب رابط جديد
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
                <Link href="/login" className="block">
                  <Button variant="outline" className="w-full" size="lg">
                    العودة لتسجيل الدخول
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
        <div className="w-full max-w-md">
          <Card className="shadow-purple border-purple-100">
            <CardHeader className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">تم بنجاح!</CardTitle>
                <CardDescription className="text-base mt-2">
                  تم إعادة تعيين كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Link href="/login" className="block">
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  size="lg"
                >
                  تسجيل الدخول الآن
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
              <CardTitle className="text-3xl font-bold">إعادة تعيين كلمة المرور</CardTitle>
              <CardDescription className="text-base mt-2">
                أدخل كلمة المرور الجديدة لحسابك
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium">
                  كلمة المرور الجديدة
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pr-11 pl-11 h-11 text-base"
                    value={formData.password}
                    onChange={(e) => {
                      setFormData({ ...formData, password: e.target.value });
                      setError("");
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>

                {formData.password && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">قوة كلمة المرور</span>
                      <span className="font-medium">{getStrengthText(passwordStrength)}</span>
                    </div>
                    <Progress value={passwordStrength} className="h-2">
                      <div className={`h-full ${getStrengthColor(passwordStrength)} transition-all`} />
                    </Progress>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li className={formData.password.length >= 8 ? "text-green-600" : ""}>
                        {formData.password.length >= 8 ? "✓" : "•"} 8 أحرف على الأقل
                      </li>
                      <li className={/[A-Z]/.test(formData.password) ? "text-green-600" : ""}>
                        {/[A-Z]/.test(formData.password) ? "✓" : "•"} حرف كبير واحد على الأقل
                      </li>
                      <li className={/[0-9]/.test(formData.password) ? "text-green-600" : ""}>
                        {/[0-9]/.test(formData.password) ? "✓" : "•"} رقم واحد على الأقل
                      </li>
                      <li className={/[^a-zA-Z0-9]/.test(formData.password) ? "text-green-600" : ""}>
                        {/[^a-zA-Z0-9]/.test(formData.password) ? "✓" : "•"} رمز خاص واحد على الأقل
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">
                  تأكيد كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="pr-11 pl-11 h-11 text-base"
                    value={formData.confirmPassword}
                    onChange={(e) => {
                      setFormData({ ...formData, confirmPassword: e.target.value });
                      setError("");
                    }}
                    required
                  />
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-xs text-red-600">كلمات المرور غير متطابقة</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || passwordStrength < 40 || formData.password !== formData.confirmPassword}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    جاري إعادة التعيين...
                  </>
                ) : (
                  <>
                    إعادة تعيين كلمة المرور
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </>
                )}
              </Button>
            </form>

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
