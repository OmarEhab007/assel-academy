"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Shield,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Award,
  FileText,
  Lock,
  Users,
  TrendingUp,
  Bug,
  Eye,
  Server,
  Smartphone,
  Globe,
  Trophy,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "1,000,000 ريال", label: "إجمالي المكافآت" },
  { value: "+200", label: "باحث أمني" },
  { value: "+850", label: "ثغرة مكتشفة" },
  { value: "5 أيام", label: "متوسط الاستجابة" },
];

const rewardTiers = [
  {
    severity: "حرجة",
    icon: AlertTriangle,
    color: "bg-red-500",
    minReward: "20,000",
    maxReward: "100,000",
    description: "ثغرات تسمح بالوصول الكامل للنظام أو سرقة البيانات الحساسة",
    examples: [
      "تنفيذ كود عن بعد (RCE)",
      "حقن SQL في قواعد البيانات الرئيسية",
      "تجاوز المصادقة الكاملة",
      "الوصول غير المصرح للبيانات المالية",
    ],
  },
  {
    severity: "عالية",
    icon: AlertTriangle,
    color: "bg-orange-500",
    minReward: "10,000",
    maxReward: "20,000",
    description: "ثغرات تؤثر على أمان المستخدمين أو سلامة البيانات",
    examples: [
      "Cross-Site Scripting (XSS) مخزن",
      "اختراق الحسابات المميزة",
      "رفع ملفات ضارة",
      "تسريب معلومات حساسة",
    ],
  },
  {
    severity: "متوسطة",
    icon: AlertTriangle,
    color: "bg-yellow-500",
    minReward: "3,000",
    maxReward: "10,000",
    description: "ثغرات تؤثر على جزء من النظام أو مجموعة من المستخدمين",
    examples: [
      "CSRF على وظائف حساسة",
      "تسريب معلومات غير حرجة",
      "نقاط ضعف في التحقق",
      "مشاكل في التشفير",
    ],
  },
  {
    severity: "منخفضة",
    icon: CheckCircle,
    color: "bg-blue-500",
    minReward: "500",
    maxReward: "3,000",
    description: "ثغرات ذات تأثير محدود أو تتطلب شروط خاصة للاستغلال",
    examples: [
      "مشاكل في CORS",
      "تسريب إصدارات البرمجيات",
      "نقاط ضعف في المعلومات",
      "تكوينات أمنية ضعيفة",
    ],
  },
];

const inScope = [
  {
    name: "منصة سطر التعليمية",
    url: "*.satr.assel.sa",
    icon: Globe,
    description: "المنصة الرئيسية للتعلم الإلكتروني",
  },
  {
    name: "تطبيقات الجوال",
    url: "تطبيقات iOS و Android",
    icon: Smartphone,
    description: "تطبيقات الجوال الرسمية",
  },
  {
    name: "واجهات برمجية (API)",
    url: "api.assel.sa",
    icon: Server,
    description: "جميع الواجهات البرمجية العامة",
  },
  {
    name: "البوابة الإلكترونية",
    url: "*.assel.sa",
    icon: Globe,
    description: "الموقع الرئيسي وجميع الصفحات العامة",
  },
];

const outOfScope = [
  "هجمات الحرمان من الخدمة (DoS/DDoS)",
  "الهندسة الاجتماعية على الموظفين",
  "اختبار الاختراق المادي للمكاتب",
  "ثغرات في خدمات الطرف الثالث",
  "رسائل البريد الإلكتروني العشوائية",
  "تقارير تم اكتشافها بواسطة أدوات آلية فقط",
  "مشاكل المتصفحات القديمة جداً",
  "ثغرات معروفة ومنشورة سابقاً",
];

const rulesOfEngagement = [
  {
    icon: CheckCircle,
    title: "المسموح",
    items: [
      "الاختبار على الأنظمة المحددة في النطاق",
      "استخدام حسابات تجريبية للاختبار",
      "الإبلاغ عن الثغرات المكتشفة فوراً",
      "الحفاظ على سرية الثغرات حتى معالجتها",
      "التعاون مع فريق الأمن",
    ],
  },
  {
    icon: XCircle,
    title: "الممنوع",
    items: [
      "الوصول أو تعديل بيانات المستخدمين الآخرين",
      "إجراء اختبارات تؤثر على أداء الخدمة",
      "مشاركة الثغرات مع أي جهة أخرى",
      "استغلال الثغرات لأغراض شخصية",
      "الاختبار دون تسجيل في البرنامج",
    ],
  },
];

const hallOfFame = [
  {
    rank: 1,
    name: "عبدالعزيز الشمري",
    reports: 42,
    totalReward: "320,000 ريال",
    badge: "🥇",
    title: "باحث أسطوري",
    criticalBugs: 8,
  },
  {
    rank: 2,
    name: "سارة القحطاني",
    reports: 38,
    totalReward: "285,000 ريال",
    badge: "🥈",
    title: "خبيرة أمن متقدمة",
    criticalBugs: 6,
  },
  {
    rank: 3,
    name: "أحمد العتيبي",
    reports: 35,
    totalReward: "245,000 ريال",
    badge: "🥉",
    title: "محترف أمن سيبراني",
    criticalBugs: 5,
  },
  {
    rank: 4,
    name: "فاطمة الدوسري",
    reports: 28,
    totalReward: "180,000 ريال",
    badge: "🏅",
    title: "باحثة نخبة",
    criticalBugs: 4,
  },
  {
    rank: 5,
    name: "محمد المطيري",
    reports: 25,
    totalReward: "165,000 ريال",
    badge: "🏅",
    title: "خبير أمن معلومات",
    criticalBugs: 3,
  },
];

const submissionProcess = [
  {
    step: 1,
    title: "اكتشف الثغرة",
    description: "ابحث عن ثغرات أمنية في الأنظمة المحددة في النطاق",
    icon: Eye,
  },
  {
    step: 2,
    title: "وثق النتائج",
    description: "اجمع الأدلة وخطوات إعادة الإنتاج والتأثير المحتمل",
    icon: FileText,
  },
  {
    step: 3,
    title: "أرسل التقرير",
    description: "قدم تقريراً مفصلاً عبر البوابة الآمنة",
    icon: Shield,
  },
  {
    step: 4,
    title: "المراجعة والمكافأة",
    description: "يراجع فريقنا التقرير ويحدد المكافأة خلال 5 أيام",
    icon: Award,
  },
];

const benefits = [
  {
    icon: DollarSign,
    title: "مكافآت سخية",
    description: "حتى 100,000 ريال للثغرات الحرجة مع مكافآت تنافسية لجميع المستويات",
  },
  {
    icon: Award,
    title: "تقدير علني",
    description: "اسمك في قائمة الشرف وشهادة تقدير رسمية من أكاديمية أصيل",
  },
  {
    icon: Trophy,
    title: "فرص وظيفية",
    description: "أولوية التوظيف في فريق الأمن السيبراني لدينا",
  },
  {
    icon: Users,
    title: "مجتمع متميز",
    description: "انضم لمجتمع نخبة من باحثي الأمن في المملكة",
  },
  {
    icon: TrendingUp,
    title: "تطوير المهارات",
    description: "اكتسب خبرة عملية في اختبار الاختراق والأمن السيبراني",
  },
  {
    icon: Lock,
    title: "حماية قانونية",
    description: "حماية قانونية كاملة للباحثين الملتزمين بقواعد البرنامج",
  },
];

const reportRequirements = [
  "وصف واضح ومفصل للثغرة",
  "خطوات دقيقة لإعادة إنتاج المشكلة",
  "التأثير المحتمل على الأمان",
  "لقطات شاشة أو فيديو توضيحي",
  "إصدارات البرامج والمتصفحات المستخدمة",
  "اقتراحات للحل (اختياري)",
];

export default function BugBountyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 mb-4">
              برنامج المكافآت الأمنية
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              برنامج Bug Bounty من أصيل
            </h1>
            <p className="text-xl text-white/90 mb-8">
              ساعدنا في تأمين منصاتنا التعليمية واحصل على مكافآت مالية سخية.
              نبحث عن باحثي أمن أخلاقيين لاكتشاف الثغرات قبل المهاجمين.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">
                  ابدأ البحث الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <FileText className="w-5 h-5 ml-2" />
                قواعد البرنامج
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-green-900">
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

      {/* Reward Tiers */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              مستويات المكافآت
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              نظام المكافآت حسب الخطورة
            </h2>
            <p className="text-lg text-muted-foreground">
              نقدر جهودك بمكافآت تنافسية تتناسب مع خطورة الثغرة المكتشفة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {rewardTiers.map((tier, index) => (
              <Card key={index} className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${tier.color} rounded-xl flex items-center justify-center`}>
                        <tier.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{tier.severity}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {tier.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">نطاق المكافأة:</span>
                      <div className="text-right">
                        <div className="font-bold text-green-600">
                          {tier.minReward} - {tier.maxReward} ريال
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-3 text-sm">أمثلة:</h4>
                  <div className="space-y-2">
                    {tier.examples.map((example, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <Bug className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{example}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              نطاق الاختبار
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ما المسموح اختباره؟
            </h2>
            <p className="text-lg text-muted-foreground">
              يشمل برنامجنا الأنظمة والتطبيقات التالية.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                داخل النطاق
              </h3>
              <div className="space-y-4">
                {inScope.map((item, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{item.name}</h4>
                          <p className="text-sm text-green-600 mb-2 font-mono">
                            {item.url}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-red-500" />
                خارج النطاق
              </h3>
              <Card className="border-red-200">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {outOfScope.map((item, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Rules of Engagement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              قواعد المشاركة
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              قواعد الاختبار والإبلاغ
            </h2>
            <p className="text-lg text-muted-foreground">
              الالتزام بهذه القواعد يضمن حماية قانونية ومكافآت كاملة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {rulesOfEngagement.map((section, index) => (
              <Card key={index} className={index === 0 ? "border-green-200" : "border-red-200"}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <section.icon className={`w-6 h-6 ${index === 0 ? "text-green-500" : "text-red-500"}`} />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {section.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <section.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${index === 0 ? "text-green-500" : "text-red-500"}`} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hall of Fame */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              قاعة المشاهير
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              أفضل باحثي الأمن
            </h2>
            <p className="text-lg text-muted-foreground">
              نكرم الباحثين الذين ساهموا في تعزيز أمان منصاتنا.
            </p>
          </div>

          <div className="grid gap-4 max-w-4xl mx-auto">
            {hallOfFame.map((researcher, index) => (
              <Card
                key={index}
                className={`hover:shadow-lg transition-all ${
                  index === 0 ? "border-2 border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50" : ""
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{researcher.badge}</div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{researcher.name}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {researcher.title}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Bug className="w-4 h-4" />
                            <span>{researcher.reports} تقرير</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                            <span>{researcher.criticalBugs} ثغرة حرجة</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-green-500" />
                            <span className="font-semibold text-green-600">
                              {researcher.totalReward}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      #{researcher.rank}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              كيفية الإبلاغ
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              عملية الإبلاغ عن الثغرات
            </h2>
            <p className="text-lg text-muted-foreground">
              اتبع هذه الخطوات للإبلاغ عن الثغرات والحصول على المكافأة.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {submissionProcess.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          <Card className="max-w-3xl mx-auto bg-slate-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                متطلبات التقرير
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reportRequirements.map((requirement, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{requirement}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              المزايا
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا تنضم لبرنامجنا؟
            </h2>
            <p className="text-lg text-muted-foreground">
              نقدر جهودك ونوفر بيئة آمنة وقانونية للبحث الأخلاقي.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Shield className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل وجدت ثغرة أمنية؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            لا تتردد في الإبلاغ عنها. نقدر مساهمتك في حماية منصاتنا ومستخدمينا.
            سجل الآن وابدأ البحث عن الثغرات الأمنية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">
                سجل وابدأ البحث
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <FileText className="w-5 h-5 ml-2" />
              أرسل تقريراً
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
