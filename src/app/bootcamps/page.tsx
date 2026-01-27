"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  Clock,
  Users,
  Calendar,
  ArrowLeft,
  Code,
  Brain,
  Shield,
  Cloud,
  Database,
  Smartphone,
  Gamepad2,
  Cpu,
  Wifi,
  BarChart,
} from "lucide-react";

const bootcamps = [
  {
    id: 1,
    title: "تطوير الويب المتكامل",
    description:
      "احترف تقنيات الويب الحديثة بما في ذلك React و Node.js وقواعد البيانات. ابنِ تطبيقات جاهزة للإنتاج من الصفر.",
    icon: Code,
    duration: "16 أسبوع",
    level: "مبتدئ",
    students: 1250,
    startDate: "مارس 2026",
    color: "bg-blue-500",
    tags: ["JavaScript", "React", "Node.js", "MongoDB"],
    format: "هجين",
    category: "development",
  },
  {
    id: 2,
    title: "الذكاء الاصطناعي وتعلم الآلة",
    description:
      "تعمق في الذكاء الاصطناعي والشبكات العصبية وتعلم الآلة باستخدام Python و TensorFlow.",
    icon: Brain,
    duration: "20 أسبوع",
    level: "متوسط",
    students: 890,
    startDate: "أبريل 2026",
    color: "bg-purple-500",
    tags: ["Python", "TensorFlow", "التعلم العميق", "NLP"],
    format: "عن بعد",
    category: "ai",
  },
  {
    id: 3,
    title: "الأمن السيبراني المحترف",
    description:
      "تعلم الاختراق الأخلاقي واختبار الاختراق وتحليل الأمان لحماية المؤسسات من التهديدات السيبرانية.",
    icon: Shield,
    duration: "14 أسبوع",
    level: "متوسط",
    students: 720,
    startDate: "مارس 2026",
    color: "bg-green-500",
    tags: ["الأمان", "الشبكات", "الاختراق الأخلاقي", "SIEM"],
    format: "هجين",
    category: "security",
  },
  {
    id: 4,
    title: "هندسة السحابة (AWS)",
    description:
      "احصل على شهادة في خدمات AWS السحابية. صمم ونشر حلول بنية تحتية سحابية قابلة للتوسع.",
    icon: Cloud,
    duration: "12 أسبوع",
    level: "متوسط",
    students: 650,
    startDate: "فبراير 2026",
    color: "bg-orange-500",
    tags: ["AWS", "DevOps", "الحوسبة السحابية", "Kubernetes"],
    format: "عن بعد",
    category: "cloud",
  },
  {
    id: 5,
    title: "علم البيانات والتحليلات",
    description:
      "حول البيانات إلى رؤى باستخدام Python و SQL وأدوات التصور. أتقن التحليل الإحصائي.",
    icon: Database,
    duration: "18 أسبوع",
    level: "مبتدئ",
    students: 980,
    startDate: "مارس 2026",
    color: "bg-cyan-500",
    tags: ["Python", "SQL", "التحليلات", "التصور"],
    format: "هجين",
    category: "data",
  },
  {
    id: 6,
    title: "تطوير تطبيقات الجوال",
    description:
      "أنشئ تطبيقات جوال متعددة المنصات باستخدام Flutter و React Native. انشر على iOS و Android.",
    icon: Smartphone,
    duration: "14 أسبوع",
    level: "متوسط",
    students: 540,
    startDate: "أبريل 2026",
    color: "bg-pink-500",
    tags: ["Flutter", "React Native", "الجوال", "iOS", "Android"],
    format: "حضوري",
    category: "development",
  },
  {
    id: 7,
    title: "تطوير الألعاب مع Unity",
    description:
      "أنشئ ألعاباً غامرة باستخدام محرك Unity. تعلم C# وتصميم الألعاب وأساسيات النمذجة ثلاثية الأبعاد.",
    icon: Gamepad2,
    duration: "16 أسبوع",
    level: "مبتدئ",
    students: 420,
    startDate: "مايو 2026",
    color: "bg-indigo-500",
    tags: ["Unity", "C#", "تصميم الألعاب", "النمذجة ثلاثية الأبعاد"],
    format: "هجين",
    category: "development",
  },
  {
    id: 8,
    title: "الأنظمة المدمجة وإنترنت الأشياء",
    description:
      "ابنِ أجهزة متصلة وحلول إنترنت الأشياء. تعلم المتحكمات الدقيقة والمستشعرات والحوسبة الطرفية.",
    icon: Cpu,
    duration: "12 أسبوع",
    level: "متوسط",
    students: 310,
    startDate: "أبريل 2026",
    color: "bg-red-500",
    tags: ["Arduino", "Raspberry Pi", "IoT", "المستشعرات"],
    format: "حضوري",
    category: "hardware",
  },
  {
    id: 9,
    title: "هندسة الشبكات",
    description:
      "أتقن هندسة الشبكات والبروتوكولات والإدارة. استعد لشهادة CCNA.",
    icon: Wifi,
    duration: "10 أسابيع",
    level: "مبتدئ",
    students: 580,
    startDate: "مارس 2026",
    color: "bg-teal-500",
    tags: ["الشبكات", "CCNA", "Cisco", "TCP/IP"],
    format: "هجين",
    category: "infrastructure",
  },
  {
    id: 10,
    title: "ذكاء الأعمال والتحليلات",
    description:
      "تعلم أدوات BI مثل Tableau و Power BI و SQL لصنع قرارات الأعمال وإعداد التقارير.",
    icon: BarChart,
    duration: "8 أسابيع",
    level: "مبتدئ",
    students: 720,
    startDate: "فبراير 2026",
    color: "bg-amber-500",
    tags: ["Tableau", "Power BI", "SQL", "تحليل البيانات"],
    format: "عن بعد",
    category: "data",
  },
];

const categories = [
  { value: "all", label: "جميع المعسكرات" },
  { value: "development", label: "التطوير" },
  { value: "ai", label: "الذكاء الاصطناعي" },
  { value: "data", label: "البيانات" },
  { value: "security", label: "الأمان" },
  { value: "cloud", label: "السحابة" },
  { value: "infrastructure", label: "البنية التحتية" },
  { value: "hardware", label: "الأجهزة" },
];

const formats = [
  { value: "all", label: "جميع الأنماط" },
  { value: "عن بعد", label: "عن بعد" },
  { value: "حضوري", label: "حضوري" },
  { value: "هجين", label: "هجين" },
];

const levels = [
  { value: "all", label: "جميع المستويات" },
  { value: "مبتدئ", label: "مبتدئ" },
  { value: "متوسط", label: "متوسط" },
  { value: "متقدم", label: "متقدم" },
];

export default function BootcampsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const filteredBootcamps = bootcamps.filter((bootcamp) => {
    const matchesSearch =
      bootcamp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bootcamp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bootcamp.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory =
      selectedCategory === "all" || bootcamp.category === selectedCategory;
    const matchesFormat =
      selectedFormat === "all" || bootcamp.format === selectedFormat;
    const matchesLevel =
      selectedLevel === "all" || bootcamp.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesFormat && matchesLevel;
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              تدريب موجه للتوظيف
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              المعسكرات التدريبية المهنية
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              معسكرات تدريبية مكثفة من 1-9 أشهر مصممة لتجهيزك لسوق العمل.
              احصل على الشهادات وابدأ مسيرتك المهنية في التقنية.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث عن معسكرات، مهارات، أو تقنيات..."
                className="pr-12 pl-4 py-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/60"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 bg-slate-50 border-b sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">التصفية:</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="h-auto flex-wrap">
                  {categories.map((cat) => (
                    <TabsTrigger
                      key={cat.value}
                      value={cat.value}
                      className="text-xs"
                    >
                      {cat.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <Tabs value={selectedFormat} onValueChange={setSelectedFormat}>
                <TabsList>
                  {formats.map((format) => (
                    <TabsTrigger
                      key={format.value}
                      value={format.value}
                      className="text-xs"
                    >
                      {format.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <Tabs value={selectedLevel} onValueChange={setSelectedLevel}>
                <TabsList>
                  {levels.map((level) => (
                    <TabsTrigger
                      key={level.value}
                      value={level.value}
                      className="text-xs"
                    >
                      {level.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* Bootcamps Grid */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <p className="text-muted-foreground">
              عرض {filteredBootcamps.length} من {bootcamps.length} معسكر
            </p>
          </div>

          {filteredBootcamps.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground mb-4">
                لم يتم العثور على معسكرات تطابق معاييرك.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedFormat("all");
                  setSelectedLevel("all");
                }}
              >
                مسح التصفية
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBootcamps.map((bootcamp) => (
                <Card
                  key={bootcamp.id}
                  className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-14 h-14 ${bootcamp.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                      >
                        <bootcamp.icon className="w-7 h-7" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline">{bootcamp.level}</Badge>
                        <Badge variant="secondary" className="text-xs">
                          {bootcamp.format}
                        </Badge>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mt-4 group-hover:text-primary transition-colors">
                      {bootcamp.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">
                      {bootcamp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {bootcamp.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {bootcamp.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{bootcamp.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{bootcamp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>+{bootcamp.students} مسجل</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground col-span-2">
                        <Calendar className="w-4 h-4" />
                        <span>يبدأ: {bootcamp.startDate}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full group-hover:bg-primary" asChild>
                      <Link href={`/bootcamps/${bootcamp.id}`}>
                        عرض التفاصيل
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            غير متأكد من المعسكر المناسب لك؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            يمكن لمستشارينا مساعدتك في إيجاد البرنامج المثالي بناءً على
            أهدافك وخبرتك وجدولك الزمني.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">تحدث مع مستشار</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/faq">الأسئلة الشائعة</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
