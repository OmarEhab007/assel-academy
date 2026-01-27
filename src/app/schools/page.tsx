import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Code,
  Gamepad2,
  Cpu,
  Brain,
  Users,
  Calendar,
  Award,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const programs = [
  {
    title: "أساسيات البرمجة",
    ageGroup: "12-14 سنة",
    description: "مقدمة في مفاهيم البرمجة من خلال البرمجة المرئية و Scratch.",
    icon: Code,
    duration: "12 أسبوع",
    color: "bg-blue-500",
  },
  {
    title: "تطوير الألعاب",
    ageGroup: "13-16 سنة",
    description: "أنشئ ألعابك الخاصة باستخدام محركات الألعاب الشهيرة وتعلم البرمجة.",
    icon: Gamepad2,
    duration: "16 أسبوع",
    color: "bg-purple-500",
  },
  {
    title: "الروبوتات والإلكترونيات",
    ageGroup: "12-17 سنة",
    description: "ابنِ وبرمج الروبوتات باستخدام Arduino والمستشعرات.",
    icon: Cpu,
    duration: "14 أسبوع",
    color: "bg-green-500",
  },
  {
    title: "الذكاء الاصطناعي للمبتكرين الصغار",
    ageGroup: "14-17 سنة",
    description: "اكتشف أساسيات الذكاء الاصطناعي وتعلم الآلة.",
    icon: Brain,
    duration: "12 أسبوع",
    color: "bg-orange-500",
  },
];

const features = [
  "فصول صغيرة (15 طالب كحد أقصى)",
  "مدربون خبراء بخبرة تدريسية",
  "نهج التعلم القائم على المشاريع",
  "جداول عطلة نهاية الأسبوع وبعد المدرسة",
  "مرافق تعليمية حديثة",
  "شهادات إتمام",
];

const stats = [
  { value: "+2,500", label: "طالب مسجل" },
  { value: "+50", label: "برنامج مقدم" },
  { value: "15", label: "فوز في المسابقات" },
  { value: "95%", label: "رضا أولياء الأمور" },
];

export default function SchoolsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 mb-4">
              الأعمار 12-17
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              مدارس أصيل
            </h1>
            <p className="text-xl text-white/80 mb-8">
              إلهام الجيل القادم من قادة التقنية. برامجنا للشباب
              تعرّف الطلاب على البرمجة والروبوتات والذكاء الاصطناعي وأكثر من خلال
              تعلم ممتع وجذاب قائم على المشاريع.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">
                  سجل طفلك
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                تحميل الكتيب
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

      {/* Programs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              برامج الشباب
            </h2>
            <p className="text-lg text-muted-foreground">
              برامج جذابة مصممة خصيصاً للمتعلمين الصغار، تركز على
              المشاريع العملية والتطبيقات الواقعية.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-14 h-14 ${program.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                    <program.icon className="w-7 h-7" />
                  </div>
                  <Badge variant="outline" className="w-fit mb-2">
                    {program.ageGroup}
                  </Badge>
                  <CardTitle>{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    {program.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{program.duration}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                لماذا مدارس أصيل؟
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                مصممة للعقول الشابة
              </h2>
              <p className="text-muted-foreground mb-8">
                برامجنا مصممة خصيصاً للطلاب من 12-17 عاماً،
                تجعل مفاهيم التقنية المعقدة سهلة الوصول وممتعة من خلال
                المشاريع العملية والتعلم التعاوني.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Users className="w-8 h-8 text-purple-500 mb-3" />
                <h3 className="font-semibold mb-2">فصول صغيرة</h3>
                <p className="text-sm text-muted-foreground">اهتمام شخصي لكل طالب.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Award className="w-8 h-8 text-purple-500 mb-3" />
                <h3 className="font-semibold mb-2">المسابقات</h3>
                <p className="text-sm text-muted-foreground">شارك في مسابقات التقنية الإقليمية والعالمية.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm col-span-2">
                <Calendar className="w-8 h-8 text-purple-500 mb-3" />
                <h3 className="font-semibold mb-2">جداول مرنة</h3>
                <p className="text-sm text-muted-foreground">برامج عطلة نهاية الأسبوع وبعد المدرسة تناسب جدولك.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            امنح طفلك بداية متقدمة في التقنية
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            التسجيل مفتوح للفصل الدراسي الربيعي. المقاعد محدودة!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">
                سجل الآن
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/contact">تحدث معنا</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
