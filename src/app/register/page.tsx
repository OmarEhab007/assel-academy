"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  Phone,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle,
  Code,
  Database,
  Smartphone,
  Globe,
  Cpu,
  Palette
} from "lucide-react";

const benefits = [
  "الوصول للدورات المجانية عبر الإنترنت",
  "التسجيل في المعسكرات والبرامج",
  "الدعم الوظيفي والموارد",
  "المجتمع والتواصل",
];

const programmingTracks = [
  { id: "web", name: "تطوير الويب", icon: Globe, color: "bg-blue-500" },
  { id: "mobile", name: "تطوير التطبيقات", icon: Smartphone, color: "bg-green-500" },
  { id: "backend", name: "البرمجة الخلفية", icon: Database, color: "bg-purple-500" },
  { id: "ai", name: "الذكاء الاصطناعي", icon: Cpu, color: "bg-orange-500" },
  { id: "design", name: "تصميم UI/UX", icon: Palette, color: "bg-pink-500" },
  { id: "general", name: "برمجة عامة", icon: Code, color: "bg-gray-500" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedTracks, setSelectedTracks] = useState<string[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const progress = (step / 3) * 100;

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleTrack = (trackId: string) => {
    setSelectedTracks(prev =>
      prev.includes(trackId)
        ? prev.filter(id => id !== trackId)
        : [...prev, trackId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 3 && agreedToTerms) {
      console.log({ ...formData, interests: selectedTracks });
      // Redirect to dashboard on successful registration
      router.push("/dashboard");
    }
  };

  const handleSocialRegister = (provider: string) => {
    console.log(`Register with ${provider}`);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-[80vh] flex items-center bg-gradient-to-br from-purple-50 via-white to-purple-50 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Side - Benefits */}
          <div className="hidden lg:block lg:sticky lg:top-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-purple">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
              <span className="font-bold text-2xl bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
                أكاديمية أصيل
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              ابدأ رحلتك التقنية اليوم
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              انضم إلى آلاف المتعلمين الذين حولوا مسيرتهم المهنية
              مع تعليم تقني عالمي المستوى.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-base">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <Card className="shadow-purple border-purple-100">
            <CardHeader className="space-y-4">
              <div className="text-center">
                <CardTitle className="text-3xl font-bold">إنشاء حساب جديد</CardTitle>
                <CardDescription className="text-base mt-2">
                  {step === 1 && "أدخل معلوماتك الشخصية"}
                  {step === 2 && "إعداد حساب الدخول"}
                  {step === 3 && "اختر مجالات اهتمامك"}
                </CardDescription>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>الخطوة {step} من 3</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Step 1: Personal Info */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium">
                          الاسم الأول
                        </label>
                        <div className="relative">
                          <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            type="text"
                            placeholder="أحمد"
                            className="pr-11 h-11"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({ ...formData, firstName: e.target.value })
                            }
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-sm font-medium">
                          اسم العائلة
                        </label>
                        <Input
                          type="text"
                          placeholder="محمد"
                          className="h-11"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium">
                        البريد الإلكتروني
                      </label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          className="pr-11 h-11"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium">
                        رقم الجوال
                      </label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="tel"
                          placeholder="+966 5X XXX XXXX"
                          className="pr-11 h-11"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button
                      type="button"
                      onClick={handleNext}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                      size="lg"
                    >
                      التالي
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                )}

                {/* Step 2: Account Setup */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">
                        اسم المستخدم
                      </label>
                      <div className="relative">
                        <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="text"
                          placeholder="username"
                          className="pr-11 h-11"
                          value={formData.username}
                          onChange={(e) =>
                            setFormData({ ...formData, username: e.target.value })
                          }
                          required
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        سيكون هذا عنوان ملفك الشخصي
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium">
                        كلمة المرور
                      </label>
                      <div className="relative">
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          className="pr-11 pl-11 h-11"
                          value={formData.password}
                          onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                          }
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
                      <p className="text-xs text-muted-foreground">
                        يجب أن تحتوي على 8 أحرف على الأقل
                      </p>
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
                          className="pr-11 pl-11 h-11"
                          value={formData.confirmPassword}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              confirmPassword: e.target.value,
                            })
                          }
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
                    </div>

                    <div className="flex gap-3">
                      <Button
                        type="button"
                        onClick={handleBack}
                        variant="outline"
                        className="w-full"
                        size="lg"
                      >
                        <ArrowRight className="w-4 h-4 ml-2" />
                        السابق
                      </Button>
                      <Button
                        type="button"
                        onClick={handleNext}
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                        size="lg"
                      >
                        التالي
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Interests */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-semibold mb-3">اختر مجالات اهتمامك</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        سنستخدم هذه المعلومات لتخصيص تجربتك التعليمية
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {programmingTracks.map((track) => {
                          const Icon = track.icon;
                          const isSelected = selectedTracks.includes(track.id);
                          return (
                            <button
                              key={track.id}
                              type="button"
                              onClick={() => toggleTrack(track.id)}
                              className={`
                                relative p-4 rounded-xl border-2 transition-all text-right
                                ${isSelected
                                  ? 'border-purple-500 bg-purple-50 shadow-md'
                                  : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
                                }
                              `}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`w-10 h-10 rounded-lg ${track.color} flex items-center justify-center flex-shrink-0`}>
                                  <Icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-sm">{track.name}</p>
                                </div>
                              </div>
                              {isSelected && (
                                <div className="absolute top-2 left-2">
                                  <CheckCircle className="w-5 h-5 text-purple-600 fill-current" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-start gap-2 p-4 bg-purple-50 rounded-lg">
                      <Checkbox
                        id="terms"
                        checked={agreedToTerms}
                        onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                        className="mt-1"
                      />
                      <label htmlFor="terms" className="text-sm cursor-pointer">
                        أوافق على{" "}
                        <Link href="/terms" className="text-purple-600 hover:text-purple-700 hover:underline font-semibold">
                          الشروط والأحكام
                        </Link>{" "}
                        و{" "}
                        <Link href="/privacy" className="text-purple-600 hover:text-purple-700 hover:underline font-semibold">
                          سياسة الخصوصية
                        </Link>
                      </label>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        type="button"
                        onClick={handleBack}
                        variant="outline"
                        className="w-full"
                        size="lg"
                      >
                        <ArrowRight className="w-4 h-4 ml-2" />
                        السابق
                      </Button>
                      <Button
                        type="submit"
                        disabled={!agreedToTerms}
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:opacity-50"
                        size="lg"
                      >
                        إنشاء الحساب
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </div>
                  </div>
                )}
              </form>

              {step === 1 && (
                <>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-muted-foreground">
                        أو سجل باستخدام
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full hover:bg-purple-50 hover:border-purple-200 transition-colors"
                      onClick={() => handleSocialRegister("Google")}
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full hover:bg-purple-50 hover:border-purple-200 transition-colors"
                      onClick={() => handleSocialRegister("Apple")}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                      </svg>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full hover:bg-purple-50 hover:border-purple-200 transition-colors"
                      onClick={() => handleSocialRegister("Microsoft")}
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#f25022" d="M1 1h10v10H1z"/>
                        <path fill="#00a4ef" d="M13 1h10v10H13z"/>
                        <path fill="#7fba00" d="M1 13h10v10H1z"/>
                        <path fill="#ffb900" d="M13 13h10v10H13z"/>
                      </svg>
                    </Button>
                  </div>
                </>
              )}

              <p className="text-center text-sm text-muted-foreground">
                لديك حساب بالفعل؟{" "}
                <Link href="/login" className="text-purple-600 hover:text-purple-700 hover:underline font-semibold">
                  سجل الدخول
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
