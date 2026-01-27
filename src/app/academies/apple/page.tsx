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
  Smartphone,
  Palette,
  Calendar,
  CheckCircle,
  Award,
} from "lucide-react";
import Link from "next/link";
import { SiSwift, SiApple, SiXcode, SiFigma } from "react-icons/si";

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

const curriculum = [
  {
    module: "أساسيات البرمجة بـ Swift",
    duration: "6 أسابيع",
    topics: [
      "مقدمة في Swift ونظام iOS البيئي",
      "المتغيرات والأنواع والتحكم في التدفق",
      "Functions و Closures",
      "البرمجة الكائنية في Swift",
      "Protocols و Extensions",
    ],
  },
  {
    module: "SwiftUI و UIKit",
    duration: "8 أسابيع",
    topics: [
      "بناء واجهات مع SwiftUI",
      "Navigation و State Management",
      "UIKit Essentials",
      "Auto Layout و Constraints",
      "دمج SwiftUI مع UIKit",
    ],
  },
  {
    module: "Data و Networking",
    duration: "6 أسابيع",
    topics: [
      "Core Data و Persistence",
      "URLSession و REST APIs",
      "JSON Parsing و Codable",
      "Async/Await و Combine",
      "Firebase Integration",
    ],
  },
  {
    module: "تصميم التطبيقات",
    duration: "4 أسابيع",
    topics: [
      "Human Interface Guidelines",
      "Design Systems لـ iOS",
      "Figma للمطورين",
      "Accessibility و Localization",
      "Animations و Transitions",
    ],
  },
  {
    module: "موضوعات متقدمة",
    duration: "6 أسابيع",
    topics: [
      "ARKit و RealityKit",
      "Core ML و Machine Learning",
      "WidgetKit و App Clips",
      "CloudKit و iCloud",
      "Performance Optimization",
    ],
  },
  {
    module: "مشروع التخرج",
    duration: "6 أسابيع",
    topics: [
      "تطوير تطبيق كامل من الفكرة للنشر",
      "اختبار المستخدم والتغذية الراجعة",
      "App Store Submission",
      "Marketing و ASO",
      "Presentation و Portfolio",
    ],
  },
];

const requirements = [
  "شغف بتطوير iOS وتطبيقات Apple",
  "معرفة أساسية بالبرمجة (أي لغة)",
  "حاسب Mac (نوفر خيارات استئجار)",
  "فهم أساسي للغة الإنجليزية (للتوثيق)",
  "الالتزام بالدوام الكامل لمدة 9 أشهر",
];

const applicationSteps = [
  {
    title: "التقديم الأولي",
    description: "املأ استمارة التقديم وأخبرنا عن دوافعك لتعلم تطوير iOS.",
  },
  {
    title: "تحدي Swift الأساسي",
    description: "حل مشاكل برمجية بسيطة لتقييم القدرات المنطقية والتحليلية.",
  },
  {
    title: "مقابلة الدافع",
    description: "تحدث مع فريق القبول عن أهدافك وتطلعاتك في عالم iOS.",
  },
  {
    title: "التقييم التصميمي",
    description: "ورشة عمل قصيرة لتقييم التفكير التصميمي والإبداعي (اختياري).",
  },
  {
    title: "القبول والتسجيل",
    description: "احصل على قرار القبول خلال أسبوع وابدأ رحلتك مع Apple Academy!",
  },
];

const faqs = [
  {
    question: "هل أحتاج إلى حاسب Mac للانضمام؟",
    answer:
      "نعم، تطوير iOS يتطلب Mac مع Xcode. إذا لم يكن لديك Mac، نوفر برنامج تأجير بأسعار مدعومة (MacBook Air M2 بـ 500 ريال/شهر) أو يمكنك استخدام أجهزة المختبر خلال ساعات العمل.",
  },
  {
    question: "هل البرنامج معتمد رسمياً من Apple؟",
    answer:
      "نعم! نحن أحد مراكز Apple Developer Academy المعتمدة في المملكة. المنهج معتمد من Apple والمدربون حاصلون على شهادات Apple المهنية. الخريجون يحصلون على شهادة Apple Developer Academy معترف بها عالمياً.",
  },
  {
    question: "هل يمكنني الحصول على وظيفة بعد التخرج؟",
    answer:
      "92% من خريجينا يحصلون على وظائف خلال 6 أشهر من التخرج. نوفر دعماً وظيفياً شاملاً: مراجعة السيرة الذاتية، تحضير للمقابلات، وربط مع شركات شريكة. متوسط راتب البداية هو 10,000-15,000 ريال شهرياً.",
  },
  {
    question: "ما تكلفة البرنامج؟",
    answer:
      "البرنامج مجاني بالكامل بفضل دعم Apple والشركاء! تحتاج فقط لتوفير جهاز Mac الخاص بك (أو تأجيره من خلالنا). كل المواد التعليمية والإرشاد ومساحة العمل مجانية.",
  },
  {
    question: "هل يمكنني نشر تطبيقي على App Store؟",
    answer:
      "بالتأكيد! ستطور تطبيقاً كاملاً كمشروع تخرج ونساعدك في نشره على App Store. ستحتاج لحساب Apple Developer (99$/سنة) لكن نوفر منح تغطي هذه التكلفة للمشاريع المميزة.",
  },
  {
    question: "ما الفرق بين SwiftUI و UIKit؟",
    answer:
      "SwiftUI هو إطار عمل حديث لبناء واجهات مستخدم بطريقة declarative، بينما UIKit هو الإطار التقليدي. نعلم كلاهما لأن معظم التطبيقات الموجودة تستخدم UIKit، بينما المشاريع الجديدة تتجه لـ SwiftUI. ستكون قادراً على العمل مع كليهما.",
  },
];

const partners = [
  { name: "Apple", icon: SiApple },
  { name: "Swift", icon: SiSwift },
  { name: "Xcode", icon: SiXcode },
  { name: "Figma", icon: SiFigma },
];

export default function AppleAcademyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <SiApple className="w-20 h-20 text-white" />
            </div>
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

      {/* Curriculum */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              المنهج التعليمي - 9 أشهر
            </h2>
            <p className="text-lg text-muted-foreground">
              رحلة شاملة من أساسيات Swift إلى نشر تطبيقك على App Store
            </p>
          </div>

          <Tabs defaultValue="module-0" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-8">
              {curriculum.map((_, index) => (
                <TabsTrigger key={index} value={`module-${index}`}>
                  الوحدة {index + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {curriculum.map((module, index) => (
              <TabsContent key={index} value={`module-${index}`}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{module.module}</CardTitle>
                      <Badge variant="outline">{module.duration}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {module.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span>{topic}</span>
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

      {/* Highlights */}
      <section className="py-20 bg-white">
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

      {/* Requirements & Application */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <h2 className="text-3xl font-bold mb-6">المتطلبات والأهلية</h2>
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
                  <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-900">
                      <strong>ملاحظة:</strong> إذا لم تكن لديك خبرة برمجية،
                      نوفر دورة تحضيرية مجانية مدتها أسبوعين تغطي أساسيات
                      البرمجة قبل بدء البرنامج الرئيسي.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Process */}
            <div>
              <h2 className="text-3xl font-bold mb-6">عملية التقديم</h2>
              <div className="space-y-4">
                {applicationSteps.map((step, index) => (
                  <Card key={index} className="border-l-4 border-l-purple-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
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

      {/* Partners */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">التقنيات والأدوات</h2>
          <div className="flex flex-wrap items-center justify-center gap-12">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all"
              >
                <partner.icon className="w-16 h-16" />
                <span className="text-sm font-medium text-muted-foreground">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-lg text-muted-foreground">
              إجابات على الأسئلة الأكثر شيوعاً حول أكاديمية Apple للمطورين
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
      <section className="py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <Award className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            انضم لعائلة مطوري Apple
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            ابدأ رحلتك لتصبح مطور iOS محترف مع البرنامج المعتمد من Apple
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-5 h-5" />
            <span>الدفعة القادمة: مارس 2026</span>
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
