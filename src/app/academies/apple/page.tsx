import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Code,
  Smartphone,
  Palette,
  Calendar,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const programs = [
  {
    title: "تطوير تطبيقات iOS",
    duration: "9 أشهر",
    description: "تدريب شامل على تطوير iOS باستخدام Swift و SwiftUI.",
    icon: Smartphone,
  },
  {
    title: "برمجة Swift",
    duration: "3 أشهر",
    description: "إتقان لغة البرمجة القوية من Apple من الأساسيات إلى المتقدم.",
    icon: Code,
  },
  {
    title: "مبادئ تصميم التطبيقات",
    duration: "شهرين",
    description: "تعلم إرشادات الواجهة البشرية والتفكير التصميمي.",
    icon: Palette,
  },
];

const highlights = [
  "منهج Apple الرسمي",
  "تعلم من مدربين معتمدين من Apple",
  "الوصول إلى أحدث أجهزة وبرامج Apple",
  "منهجية التعلم القائم على المشاريع",
  "دعم وظيفي وإرشاد للنشر في App Store",
  "شبكة خريجين ودعم مستمر",
];

const achievements = [
  { label: "تطبيقات منشورة في App Store", value: "+200" },
  { label: "خريج", value: "+500" },
  { label: "معدل التوظيف", value: "92%" },
  { label: "فائزون في Swift Challenge", value: "15" },
];

export default function AppleAcademyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🍎</div>
            <Badge variant="secondary" className="mb-4">
              أكاديمية Apple للمطورين
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              أنشئ تطبيقات تغير العالم
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              انضم إلى أكاديمية Apple للمطورين الرسمية في المملكة العربية السعودية.
              تعلم تطوير iOS والتفكير التصميمي وريادة الأعمال من خبراء معتمدين من Apple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/register">
                  قدم الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                اعرف المزيد
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {achievements.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              برامجنا
            </h2>
            <p className="text-lg text-muted-foreground">
              برامج تطوير Apple شاملة مصممة لتحويلك إلى مطور iOS محترف.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                    <program.icon className="w-7 h-7" />
                  </div>
                  <CardTitle>{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="mb-3">
                    {program.duration}
                  </Badge>
                  <p className="text-muted-foreground">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                لماذا تختار أكاديمية Apple للمطورين؟
              </h2>
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">مستعد للبدء؟</h3>
              <p className="text-gray-300 mb-6">
                التقديم مفتوح للدفعة القادمة التي تبدأ في مارس 2026.
              </p>
              <div className="flex items-center gap-4 mb-6">
                <Calendar className="w-5 h-5" />
                <span>الدفعة القادمة: مارس 2026</span>
              </div>
              <Button variant="secondary" className="w-full" asChild>
                <Link href="/register">قدم الآن</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
