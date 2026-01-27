"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Trophy,
  Code,
  Zap,
  Users,
  Calendar,
  Clock,
  Award,
  Target,
  TrendingUp,
  Brain,
  Shield,
  Database,
  Cpu,
  Star,
  Medal,
  CheckCircle,
  Gift,
  Crown,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "+50,000", label: "متحدي نشط" },
  { value: "+1,200", label: "تحدي برمجي" },
  { value: "+200", label: "مسابقة شهرية" },
  { value: "500,000 ريال", label: "جوائز سنوية" },
];

const categories = [
  {
    name: "الخوارزميات",
    challenges: 450,
    icon: Cpu,
    color: "bg-purple-500",
    description: "خوارزميات البحث والترتيب والمسائل الرياضية",
  },
  {
    name: "هياكل البيانات",
    challenges: 380,
    icon: Database,
    color: "bg-blue-500",
    description: "القوائم، الأشجار، الرسوم البيانية والهياكل المتقدمة",
  },
  {
    name: "الذكاء الاصطناعي",
    challenges: 220,
    icon: Brain,
    color: "bg-pink-500",
    description: "تعلم الآلة، التعلم العميق ومعالجة اللغات",
  },
  {
    name: "الأمن السيبراني",
    challenges: 150,
    icon: Shield,
    color: "bg-green-500",
    description: "التشفير، الاختراق الأخلاقي وأمن التطبيقات",
  },
];

const upcomingCompetitions = [
  {
    title: "تحدي الخوارزميات الربيعي",
    date: "15 فبراير 2026",
    duration: "3 ساعات",
    participants: 2500,
    prize: "50,000 ريال",
    level: "جميع المستويات",
    status: "قريباً",
    color: "bg-purple-500",
  },
  {
    title: "هاكاثون الذكاء الاصطناعي",
    date: "1 مارس 2026",
    duration: "48 ساعة",
    participants: 800,
    prize: "100,000 ريال",
    level: "متقدم",
    status: "التسجيل مفتوح",
    color: "bg-blue-500",
  },
  {
    title: "تحدي الأمن السيبراني",
    date: "20 مارس 2026",
    duration: "6 ساعات",
    participants: 1200,
    prize: "75,000 ريال",
    level: "متوسط - متقدم",
    status: "قريباً",
    color: "bg-green-500",
  },
];

const leaderboard = [
  {
    rank: 1,
    name: "أحمد المطيري",
    points: 8950,
    solvedChallenges: 487,
    badge: "🥇",
    title: "أسطورة البرمجة",
  },
  {
    rank: 2,
    name: "سارة العتيبي",
    points: 8720,
    solvedChallenges: 465,
    badge: "🥈",
    title: "محترفة متقدمة",
  },
  {
    rank: 3,
    name: "عبدالله القحطاني",
    points: 8480,
    solvedChallenges: 442,
    badge: "🥉",
    title: "بطل التحديات",
  },
  {
    rank: 4,
    name: "فاطمة الدوسري",
    points: 8120,
    solvedChallenges: 420,
    badge: "🏅",
    title: "محترفة متقدمة",
  },
  {
    rank: 5,
    name: "محمد الشمري",
    points: 7890,
    solvedChallenges: 398,
    badge: "🏅",
    title: "متحدي نخبة",
  },
];

const rewardTiers = [
  {
    tier: "البرونزية",
    icon: Medal,
    color: "bg-orange-500",
    minPoints: 100,
    benefits: [
      "شارة البرونزية على الملف الشخصي",
      "وصول لتحديات حصرية",
      "خصم 10% على المعسكرات التدريبية",
    ],
  },
  {
    tier: "الفضية",
    icon: Award,
    color: "bg-gray-400",
    minPoints: 500,
    benefits: [
      "شارة الفضية على الملف الشخصي",
      "أولوية التسجيل في المسابقات",
      "خصم 15% على المعسكرات التدريبية",
      "دعوات لمقابلات العمل",
    ],
  },
  {
    tier: "الذهبية",
    icon: Trophy,
    color: "bg-yellow-500",
    minPoints: 2000,
    benefits: [
      "شارة الذهبية على الملف الشخصي",
      "مرشد شخصي من خبراء الصناعة",
      "خصم 25% على جميع البرامج",
      "فرص عمل حصرية من شركاء أصيل",
      "دعوات لأحداث خاصة",
    ],
  },
  {
    tier: "البلاتينية",
    icon: Crown,
    color: "bg-purple-500",
    minPoints: 5000,
    benefits: [
      "شارة البلاتينية على الملف الشخصي",
      "وصول مجاني لجميع المعسكرات",
      "جلسات تدريب فردية",
      "فرص عمل مباشرة من الشركات الكبرى",
      "شهادة تقدير خاصة من أصيل",
      "مكافآت مالية شهرية",
    ],
  },
];

const features = [
  {
    icon: Code,
    title: "تحديات يومية",
    description: "مشاكل برمجية جديدة كل يوم في مختلف مستويات الصعوبة",
  },
  {
    icon: Trophy,
    title: "مسابقات أسبوعية",
    description: "تنافس مع آلاف المبرمجين في مسابقات موقوتة",
  },
  {
    icon: TrendingUp,
    title: "نظام تصنيف عالمي",
    description: "تتبع تقدمك وتنافس على المراتب الأولى محلياً وعالمياً",
  },
  {
    icon: Gift,
    title: "جوائز قيمة",
    description: "اربح جوائز مالية وشهادات وفرص عمل من خلال أدائك",
  },
  {
    icon: Users,
    title: "مجتمع نشط",
    description: "شارك الحلول وتعلم من أفضل المبرمجين",
  },
  {
    icon: Target,
    title: "تحليل مفصل",
    description: "احصل على تحليل شامل لأدائك ونقاط التحسين",
  },
];

const howToParticipate = [
  {
    step: 1,
    title: "إنشاء حساب",
    description: "سجل مجاناً وأنشئ ملفك الشخصي على منصة أصيل",
    icon: Users,
  },
  {
    step: 2,
    title: "اختر التحدي",
    description: "تصفح مكتبة التحديات واختر ما يناسب مستواك",
    icon: Target,
  },
  {
    step: 3,
    title: "اكتب الحل",
    description: "استخدم محرر الأكواد المتكامل بأكثر من 40 لغة برمجة",
    icon: Code,
  },
  {
    step: 4,
    title: "اربح النقاط",
    description: "احصل على نقاط وارتقِ في المستويات واربح الجوائز",
    icon: Trophy,
  },
];

const supportedLanguages = [
  "Python",
  "Java",
  "C++",
  "JavaScript",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "C#",
  "Ruby",
  "PHP",
  "TypeScript",
];

export default function ChallengesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 mb-4">
              منصة البرمجة التنافسية
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              تحديات أصيل البرمجية
            </h1>
            <p className="text-xl text-white/90 mb-8">
              اختبر مهاراتك البرمجية من خلال آلاف التحديات والمسابقات.
              تنافس مع أفضل المبرمجين في المملكة والعالم واربح جوائز قيمة وفرص عمل مميزة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">
                  ابدأ التحدي الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Trophy className="w-5 h-5 ml-2" />
                عرض المسابقات
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-purple-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Badge variant="secondary" className="mb-4">
                لوحة المتصدرين
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                أفضل المبرمجين هذا الشهر
              </h2>
              <p className="text-lg text-muted-foreground">
                تنافس مع أفضل العقول البرمجية في المملكة.
              </p>
            </div>
            <Button variant="outline">
              <TrendingUp className="w-4 h-4 ml-2" />
              عرض التصنيف الكامل
            </Button>
          </div>

          <div className="grid gap-4">
            {leaderboard.map((user, index) => (
              <Card
                key={index}
                className={`hover:shadow-lg transition-all ${
                  index === 0 ? "border-2 border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50" : ""
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{user.badge}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{user.name}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {user.title}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{user.points.toLocaleString()} نقطة</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span>{user.solvedChallenges} تحدي</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      #{user.rank}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              فئات التحديات
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              اختر مجال تحديك
            </h2>
            <p className="text-lg text-muted-foreground">
              أكثر من 1200 تحدي برمجي في 4 فئات رئيسية لجميع المستويات.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-all cursor-pointer group hover:border-purple-500">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 ${category.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <category.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {category.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Badge variant="outline">{category.challenges} تحدي</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Competitions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              المسابقات القادمة
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              جدول المسابقات
            </h2>
            <p className="text-lg text-muted-foreground">
              سجل الآن في المسابقات القادمة وتنافس على جوائز قيمة.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {upcomingCompetitions.map((competition, index) => (
              <Card key={index} className="hover:shadow-lg transition-all group">
                <CardHeader>
                  <div className={`w-12 h-12 ${competition.color} rounded-xl flex items-center justify-center mb-3`}>
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="group-hover:text-purple-600 transition-colors">
                    {competition.title}
                  </CardTitle>
                  <Badge
                    variant={competition.status === "التسجيل مفتوح" ? "default" : "secondary"}
                    className="w-fit mt-2"
                  >
                    {competition.status}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{competition.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{competition.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{competition.participants.toLocaleString()} مشارك</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Gift className="w-4 h-4 text-yellow-500" />
                    <span className="font-semibold text-yellow-600">{competition.prize}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <Badge variant="outline">{competition.level}</Badge>
                  </div>
                  <Button className="w-full mt-4" variant={competition.status === "التسجيل مفتوح" ? "default" : "outline"}>
                    {competition.status === "التسجيل مفتوح" ? "سجل الآن" : "تذكيري"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reward Tiers */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              نظام المكافآت
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              مستويات الجوائز والامتيازات
            </h2>
            <p className="text-lg text-muted-foreground">
              كلما حللت تحديات أكثر، كلما حصلت على مكافآت وفرص أفضل.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rewardTiers.map((tier, index) => (
              <Card key={index} className="hover:shadow-xl transition-all">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${tier.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <tier.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{tier.tier}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    من {tier.minPoints.toLocaleString()} نقطة
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {tier.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Participate */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              كيف تشارك
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ابدأ رحلتك في 4 خطوات بسيطة
            </h2>
            <p className="text-lg text-muted-foreground">
              الانضمام سهل ومجاني، ابدأ الآن وطور مهاراتك.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {howToParticipate.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-2">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              مميزات المنصة
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا تحديات أصيل؟
            </h2>
            <p className="text-lg text-muted-foreground">
              منصة متكاملة مصممة لتطوير مهاراتك البرمجية وفتح فرص جديدة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Languages */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">
              لغات البرمجة المدعومة
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              برمج بلغتك المفضلة
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              ندعم أكثر من 40 لغة برمجة بما في ذلك:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {supportedLanguages.map((lang, index) => (
                <Badge key={index} variant="outline" className="text-sm py-2 px-4">
                  {lang}
                </Badge>
              ))}
              <Badge variant="outline" className="text-sm py-2 px-4">
                +30 لغة أخرى
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Zap className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل أنت مستعد للتحدي؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم إلى أكثر من 50 ألف مبرمج وابدأ حل التحديات اليوم. سجل مجاناً وابدأ رحلتك نحو الاحتراف.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">
              ابدأ الآن مجاناً
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
