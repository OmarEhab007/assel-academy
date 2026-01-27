"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import {
  SiC,
  SiPython,
  SiJavascript,
  SiLinux,
  SiGit,
  SiDocker,
} from "react-icons/si";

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

const requirements = [
  "عقلية حل المشكلات والتفكير المنطقي القوي",
  "استعداد للتعلم الذاتي والعمل الجماعي",
  "إجادة اللغة الإنجليزية للقراءة والكتابة",
  "جهاز كمبيوتر محمول (Linux/Mac يفضل)",
  "الالتزام بالدوام الكامل 9 أشهر - 40+ ساعة أسبوعياً",
];

const applicationSteps = [
  {
    title: "التقديم عبر الإنترنت",
    description:
      "املأ الاستمارة الأولية وأخبرنا لماذا تريد أن تصبح مهندس برمجيات.",
  },
  {
    title: "التحديات المنطقية",
    description:
      "أكمل سلسلة من التحديات المنطقية والبرمجية عبر الإنترنت لتقييم القدرات الأساسية.",
  },
  {
    title: "المقابلة التقنية",
    description:
      "مقابلة فنية لتقييم مهارات حل المشكلات والتفكير الخوارزمي.",
  },
  {
    title: "مشروع القبول",
    description:
      "بناء مشروع برمجي صغير يثبت قدرتك على التعلم الذاتي والمثابرة.",
  },
  {
    title: "القبول النهائي",
    description:
      "احصل على قرار القبول خلال 10 أيام وابدأ التحضير للبرنامج المكثف!",
  },
];

const faqs = [
  {
    question: "هل أحتاج إلى خبرة برمجية مسبقة؟",
    answer:
      "لا! البرنامج مصمم للمبتدئين الأذكياء والمتحمسين. لا نتطلب خبرة برمجية، بل نبحث عن القدرة على التفكير المنطقي، حل المشكلات، والالتزام. سنعلمك كل شيء من الصفر.",
  },
  {
    question: "ما معنى 'بدون رسوم دراسية'؟",
    answer:
      "البرنامج مجاني بالكامل - لا تدفع أي رسوم مقدماً. ننجح عندما تنجح أنت! بعد التخرج والحصول على وظيفة، تدفع نسبة صغيرة من راتبك للسنتين الأوليين فقط (Income Share Agreement). إذا لم تحصل على وظيفة، لا تدفع شيئاً.",
  },
  {
    question: "كم يستغرق البرنامج؟ هل يمكنني العمل خلاله؟",
    answer:
      "البرنامج مكثف لمدة 9 أشهر بدوام كامل (40-60 ساعة أسبوعياً). لا يمكن الجمع مع وظيفة بدوام كامل لأن التعلم عميق ويتطلب تركيزاً كاملاً. استثمر 9 أشهر لتغيير مسارك المهني مدى الحياة!",
  },
  {
    question: "ما الذي يميز Holberton عن البرامج الأخرى؟",
    answer:
      "التعلم القائم على المشاريع والأقران - لا محاضرات تقليدية! تتعلم بالممارسة وحل مشاكل حقيقية. تعمل مع زملائك، تراجع كود بعضكم، وتتعلم كيف يعمل المطورون في الشركات. هذا يجهزك للواقع أفضل من أي محاضرة.",
  },
  {
    question: "أين يعمل الخريجون؟",
    answer:
      "خريجونا يعملون في أفضل شركات التقنية: شركات ناشئة، شركات سعودية كبرى، شركات عالمية، وبعضهم بدأ شركاته الخاصة. أدوار شائعة: Backend Developer, Full-Stack Engineer, DevOps Engineer, Software Engineer.",
  },
  {
    question: "هل الشهادة معترف بها؟",
    answer:
      "Holberton School معترف بها عالمياً كبديل حديث للتعليم التقليدي. شهادتنا معتمدة دولياً والشركات تعرف جودة خريجي Holberton. المهارات العملية والمشاريع في portfolio أهم من أي شهادة أكاديمية تقليدية في سوق التقنية.",
  },
];

const technologies = [
  { name: "C Language", icon: SiC },
  { name: "Python", icon: SiPython },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Linux", icon: SiLinux },
  { name: "Git", icon: SiGit },
  { name: "Docker", icon: SiDocker },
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

      {/* Curriculum with Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              منهج 9 أشهر - ثلاث مراحل
            </h2>
            <p className="text-lg text-muted-foreground">
              رحلة شاملة من أساسيات البرمجة إلى هندسة البرمجيات الاحترافية
            </p>
          </div>

          <Tabs defaultValue="phase-0" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {curriculum.map((_, index) => (
                <TabsTrigger key={index} value={`phase-${index}`}>
                  المرحلة {index + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {curriculum.map((phase, index) => (
              <TabsContent key={index} value={`phase-${index}`}>
                <Card className="border-2 border-red-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl flex items-center gap-2">
                        <Code className="w-6 h-6 text-red-500" />
                        {phase.title}
                      </CardTitle>
                      <Badge variant="outline" className="text-lg px-4 py-1">
                        {phase.duration}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {phase.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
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

      {/* Requirements & Application */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <h2 className="text-3xl font-bold mb-6">المتطلبات الأساسية</h2>
              <Card>
                <CardContent className="pt-6">
                  <ul className="space-y-4">
                    {requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 bg-red-50 rounded-lg">
                    <p className="text-sm text-red-900">
                      <strong>لا نشترط:</strong> شهادة جامعية، خبرة برمجية،
                      أو خلفية تقنية. نبحث عن العقلية الصحيحة والالتزام القوي!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Process */}
            <div>
              <h2 className="text-3xl font-bold mb-6">خطوات التقديم</h2>
              <div className="space-y-4">
                {applicationSteps.map((step, index) => (
                  <Card key={index} className="border-l-4 border-l-red-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-1">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground text-sm">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">التقنيات التي ستتقنها</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            ستتعلم لغات ومنصات وأدوات تستخدمها أفضل شركات التقنية في العالم
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all"
              >
                <tech.icon className="w-16 h-16" />
                <span className="text-sm font-medium text-muted-foreground">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-lg text-muted-foreground">
              كل ما تحتاج معرفته عن أكاديمية Holberton
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-right">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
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
            انضم للدفعة القادمة وابدأ رحلتك لتصبح مهندس برمجيات محترف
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
