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
  Glasses,
  Gamepad2,
  CheckCircle,
  Calendar,
  Rocket,
  Smartphone,
  Box,
} from "lucide-react";
import Link from "next/link";
import {
  SiUnity,
  SiUnrealengine,
  SiBlender,
  SiMeta,
  SiOculus,
} from "react-icons/si";

const programs = [
  {
    title: "تطوير الواقع الافتراضي (VR)",
    duration: "6 أشهر",
    description:
      "تعلم بناء تجارب VR غامرة باستخدام Unity و Unreal Engine لأجهزة Meta Quest و HTC Vive.",
    icon: Glasses,
    level: "متوسط",
  },
  {
    title: "تطوير الواقع المعزز (AR)",
    duration: "5 أشهر",
    description:
      "أتقن تطوير تطبيقات AR للهواتف الذكية باستخدام ARKit و ARCore و Unity AR Foundation.",
    icon: Smartphone,
    level: "متوسط",
  },
  {
    title: "تطوير الألعاب ثلاثية الأبعاد",
    duration: "7 أشهر",
    description:
      "بناء ألعاب ثلاثية الأبعاد احترافية باستخدام Unity و Unreal Engine مع فيزياء واقعية.",
    icon: Gamepad2,
    level: "مبتدئ - متقدم",
  },
  {
    title: "النمذجة والرسوم المتحركة ثلاثية الأبعاد",
    duration: "4 أشهر",
    description:
      "إتقان Blender و Maya لإنشاء نماذج وشخصيات ورسوم متحركة ثلاثية الأبعاد للألعاب و Metaverse.",
    icon: Box,
    level: "مبتدئ",
  },
];

const curriculum = [
  {
    module: "أساسيات XR",
    duration: "شهر واحد",
    topics: [
      "مقدمة في VR/AR/MR",
      "تاريخ و تطور Metaverse",
      "أجهزة وتقنيات XR",
      "مبادئ تصميم تجربة المستخدم في XR",
      "إعداد بيئة التطوير",
    ],
  },
  {
    module: "تطوير Unity للـ XR",
    duration: "شهران",
    topics: [
      "أساسيات Unity و C#",
      "Unity XR Interaction Toolkit",
      "الفيزياء والتفاعلات ثلاثية الأبعاد",
      "تطوير لـ Meta Quest",
      "تحسين الأداء للـ XR",
    ],
  },
  {
    module: "نمذجة و رسوم متحركة ثلاثية الأبعاد",
    duration: "شهر ونصف",
    topics: [
      "Blender للمبتدئين",
      "النمذجة والنحت ثلاثي الأبعاد",
      "Texturing و Materials",
      "الرسوم المتحركة و Rigging",
      "تصدير الأصول للألعاب",
    ],
  },
  {
    module: "الواقع المعزز",
    duration: "شهر ونصف",
    topics: [
      "ARKit لنظام iOS",
      "ARCore لنظام Android",
      "Unity AR Foundation",
      "تتبع الصور والأسطح",
      "تطبيقات AR في التجارة الإلكترونية",
    ],
  },
  {
    module: "تطوير ألعاب متقدمة",
    duration: "شهران",
    topics: [
      "Unreal Engine 5 للألعاب",
      "Blueprints و C++",
      "اللعب متعدد اللاعبين والشبكات",
      "الذكاء الاصطناعي في الألعاب",
      "بناء عوالم مفتوحة",
    ],
  },
  {
    module: "مشروع التخرج",
    duration: "شهر ونصف",
    topics: [
      "تطوير تطبيق VR/AR كامل",
      "اختبار المستخدمين",
      "تحسين الأداء",
      "النشر على المتاجر",
      "عرض المشروع وحفظ البورتفوليو",
    ],
  },
];

const requirements = [
  "خلفية في البرمجة (C# أو JavaScript يفضل)",
  "معرفة أساسية بالرياضيات والهندسة ثلاثية الأبعاد",
  "حاسب شخصي بمواصفات قوية (GPU مخصص يفضل)",
  "شغف بالتقنيات الغامرة والألعاب",
  "القدرة على التفكير المكاني والإبداعي",
];

const applicationSteps = [
  {
    title: "تقديم الطلب",
    description: "املأ استمارة التقديم عبر الإنترنت وارفع سيرتك الذاتية.",
  },
  {
    title: "التقييم التقني",
    description: "أكمل اختبار برمجة أساسي وتحدي تفكير منطقي.",
  },
  {
    title: "مقابلة عبر الفيديو",
    description: "قابل فريق القبول لمناقشة اهتماماتك وأهدافك.",
  },
  {
    title: "مراجعة البورتفوليو",
    description: "اعرض أي مشاريع سابقة أو أعمال إبداعية (اختياري).",
  },
  {
    title: "القبول",
    description: "احصل على قرار القبول خلال أسبوعين وأكمل التسجيل.",
  },
];

const faqs = [
  {
    question: "هل أحتاج إلى نظارة VR لحضور البرنامج؟",
    answer:
      "لا، نوفر نظارات VR (Meta Quest 3) لجميع الطلاب المقبولين للاستخدام أثناء البرنامج. يمكنك أيضاً الحصول على خصم شراكة إذا أردت شراء نظارتك الخاصة.",
  },
  {
    question: "ما الفرق بين VR و AR و MR؟",
    answer:
      "الواقع الافتراضي (VR) يغمرك في عالم رقمي بالكامل. الواقع المعزز (AR) يضيف عناصر رقمية على العالم الحقيقي. الواقع المختلط (MR) يدمج بينهما حيث تتفاعل الأجسام الافتراضية مع البيئة الحقيقية.",
  },
  {
    question: "ما هي المهارات البرمجية المطلوبة؟",
    answer:
      "خبرة أساسية في البرمجة مطلوبة. معرفة C# أو JavaScript مفيدة، لكننا نغطي أساسيات C# في الأسابيع الأولى. يجب أن تكون مرتاحاً في تعلم لغة برمجة جديدة.",
  },
  {
    question: "هل يمكنني التخصص في AR فقط أو VR فقط؟",
    answer:
      "نعم! بعد الأساسيات المشتركة، يمكنك اختيار مسار تخصصي في VR أو AR أو تطوير الألعاب. يمكنك أيضاً التعلم عبر المسارات إذا رغبت في ذلك.",
  },
  {
    question: "ما هي فرص العمل بعد التخرج؟",
    answer:
      "خريجونا يعملون كمطوري XR، مطوري ألعاب، فنانين ثلاثيي الأبعاد، ومصممي تجارب غامرة في شركات الألعاب، وكالات التسويق، شركات التدريب، والمزيد. المجال ينمو بسرعة مع زيادة الاستثمار في Metaverse.",
  },
  {
    question: "هل البرنامج عبر الإنترنت أم حضوري؟",
    answer:
      "البرنامج هجين - الأسابيع الأولى والأخيرة حضورية في مختبراتنا المتخصصة، بينما يمكن إتمام معظم التطوير عن بعد. الجلسات الحضورية مهمة للتعاون واختبار VR/AR.",
  },
];

const partners = [
  { name: "Meta", icon: SiMeta },
  { name: "Oculus", icon: SiOculus },
  { name: "Unity", icon: SiUnity },
  { name: "Unreal Engine", icon: SiUnrealengine },
  { name: "Blender", icon: SiBlender },
];

const stats = [
  { label: "تطبيقات VR/AR منشورة", value: "+80" },
  { label: "خريج", value: "+250" },
  { label: "معدل التوظيف", value: "88%" },
  { label: "شركات شريكة", value: "35+" },
];

export default function MetaverseAcademyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <SiMeta className="w-20 h-20 text-white" />
            </div>
            <Badge variant="secondary" className="mb-4 bg-purple-500/20 text-purple-100 border-purple-400">
              أكاديمية الميتافيرس
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              ابنِ مستقبل الواقع الافتراضي والمعزز
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              تعلم تطوير تطبيقات VR و AR والألعاب ثلاثية الأبعاد. انضم إلى ثورة
              Metaverse وأنشئ تجارب غامرة تشكل مستقبل التفاعل الرقمي.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
                <Link href="/register">
                  قدم الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                جرب تجربة VR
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
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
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
              مسارات التخصص
            </h2>
            <p className="text-lg text-muted-foreground">
              اختر مسارك التعليمي في عالم التقنيات الغامرة والميتافيرس
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-2 hover:border-purple-500"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <program.icon className="w-7 h-7 text-purple-600" />
                  </div>
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="mb-3">
                    {program.duration}
                  </Badge>
                  <Badge variant="secondary" className="mb-3 mr-2">
                    {program.level}
                  </Badge>
                  <p className="text-muted-foreground text-sm">
                    {program.description}
                  </p>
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
              المنهج التعليمي الشامل
            </h2>
            <p className="text-lg text-muted-foreground">
              رحلة تعليمية مدتها 10 أشهر من الأساسيات إلى الاحتراف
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

      {/* Requirements & Application */}
      <section className="py-20 bg-white">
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
                      <strong>ملاحظة:</strong> نرحب بالمبتدئين المتحمسين! إذا
                      كنت تفتقر إلى بعض المتطلبات ولكن لديك شغف قوي بالـ XR،
                      قدم طلبك وسنقيم كل حالة على حدة.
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
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">شركاؤنا التقنيون</h2>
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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-lg text-muted-foreground">
              إجابات على الأسئلة الأكثر شيوعاً حول أكاديمية الميتافيرس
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
      <section className="py-20 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Rocket className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ابدأ رحلتك في عالم الميتافيرس
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            انضم لآلاف المطورين الذين يبنون مستقبل التفاعل الرقمي
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-5 h-5" />
            <span>الدفعة القادمة تبدأ: مايو 2026</span>
          </div>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">
              سجل الآن
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
