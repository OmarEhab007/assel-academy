import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Code,
  Users,
  Globe,
  CheckCircle,
  Calendar,
  Award,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

const curriculum = [
  {
    title: "الأساسيات",
    duration: "3 أشهر",
    topics: ["برمجة C", "لينكس/يونكس", "هياكل البيانات", "الخوارزميات"],
  },
  {
    title: "البرمجة المنخفضة المستوى",
    duration: "3 أشهر",
    topics: ["برمجة الأنظمة", "إدارة الذاكرة", "سكربتات Shell", "Makefiles"],
  },
  {
    title: "البرمجة العالية المستوى",
    duration: "3 أشهر",
    topics: ["بايثون", "جافاسكربت", "SQL", "تطوير APIs"],
  },
];

const highlights = [
  "أول أكاديمية Holberton في الشرق الأوسط",
  "التعلم القائم على المشاريع والأقران",
  "منهج متوافق مع الصناعة",
  "بدون رسوم دراسية - منح متاحة",
  "تجربة مكثفة بدوام كامل",
  "خدمات التوظيف والتعيين",
];

const stats = [
  { label: "معدل النجاح", value: "98%" },
  { label: "الخريجون الموظفون", value: "92%" },
  { label: "متوسط زيادة الراتب", value: "3x" },
  { label: "الشركات الشريكة", value: "+50" },
];

export default function HolbertonAcademyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-700 to-red-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 mb-4">
              أكاديمية Holberton
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              التميز في هندسة البرمجيات
            </h1>
            <p className="text-xl text-white/80 mb-8">
              أول برنامج Holberton في الشرق الأوسط. برنامج هندسة برمجيات مكثف
              لمدة 9 أشهر يستخدم التعلم القائم على المشاريع والتعاون بين الأقران.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">
                  قدم الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                تحميل المنهج
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl font-bold text-red-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              منهج 9 أشهر
            </h2>
            <p className="text-lg text-muted-foreground">
              رحلة شاملة من أساسيات البرمجة إلى هندسة البرمجيات الاحترافية.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {curriculum.map((phase, index) => (
              <Card key={index} className="border-2 hover:border-red-500 transition-colors">
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-2">
                    {phase.duration}
                  </Badge>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-red-500" />
                    {phase.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.topics.map((topic, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Methodology */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                التعلم من نظير إلى نظير
              </h2>
              <p className="text-muted-foreground mb-6">
                في أكاديمية Holberton، نؤمن بأن أفضل طريقة للتعلم هي بالممارسة.
                منهجيتنا الفريدة تجمع بين التعلم القائم على المشاريع والتعاون
                بين الأقران، محاكاةً لبيئات تطوير البرمجيات الواقعية.
              </p>
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Users className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="font-semibold mb-2">التعاون</h3>
                <p className="text-sm text-muted-foreground">تعلم مع الأقران من خلال مراجعات الكود والبرمجة الثنائية.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Code className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="font-semibold mb-2">المشاريع</h3>
                <p className="text-sm text-muted-foreground">بناء مشاريع حقيقية تحل مشاكل فعلية.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Globe className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="font-semibold mb-2">المجتمع</h3>
                <p className="text-sm text-muted-foreground">انضم لشبكة عالمية من خريجي Holberton.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Briefcase className="w-8 h-8 text-red-500 mb-3" />
                <h3 className="font-semibold mb-2">الوظائف</h3>
                <p className="text-sm text-muted-foreground">احصل على توظيف مع شركائنا في التوظيف.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <Award className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            مستعد لتصبح مهندس برمجيات؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم للدفعة القادمة وابدأ رحلتك لتصبح مهندس برمجيات محترف.
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-5 h-5" />
            <span>الدفعة القادمة تبدأ: أبريل 2026</span>
          </div>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">
              قدم الآن - مجاناً
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
