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
  Lightbulb,
  Rocket,
  TrendingUp,
  Users,
  CheckCircle,
  Calendar,
  Target,
  Brain,
  Briefcase,
  DollarSign,
  Award,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { MicrosoftIcon } from "@/components/icons/brand-icons";
import {
  SiGoogle,
  SiFigma,
  SiNotion,
  SiSlack,
  SiStripe,
} from "react-icons/si";

const programs = [
  {
    title: "من الفكرة إلى الإطلاق",
    duration: "3 أشهر",
    description:
      "برنامج مكثف لتحويل فكرتك إلى منتج قابل للتسويق (MVP) وإطلاقه للعملاء الأوائل.",
    icon: Rocket,
    stage: "مرحلة الفكرة",
  },
  {
    title: "بناء الشركات الناشئة",
    duration: "6 أشهر",
    description:
      "تعلم بناء شركة ناشئة من الصفر: التطوير، التسويق، المبيعات، والتمويل.",
    icon: TrendingUp,
    stage: "Pre-Seed",
  },
  {
    title: "قيادة المنتج",
    duration: "4 أشهر",
    description:
      "أتقن Product Management و Product Design لبناء منتجات يحبها المستخدمون.",
    icon: Target,
    stage: "جميع المستويات",
  },
  {
    title: "التسويق والنمو",
    duration: "3 أشهر",
    description:
      "استراتيجيات نمو حديثة من Growth Hacking إلى Performance Marketing لتنمية شركتك.",
    icon: TrendingUp,
    stage: "Seed+",
  },
];

const tracks = [
  {
    name: "مسار المؤسس",
    duration: "6 أشهر",
    description: "لرواد الأعمال الذين يريدون بناء شركاتهم الخاصة",
    topics: [
      "التفكير التصميمي و Lean Startup",
      "بناء MVP و Product-Market Fit",
      "نماذج الأعمال و Revenue Streams",
      "Pitching و جذب الاستثمار",
      "بناء الفريق و الثقافة",
      "Scale-up و Growth Strategies",
    ],
  },
  {
    name: "مسار Product Manager",
    duration: "4 أشهر",
    description: "للطامحين في قيادة منتجات في شركات تقنية",
    topics: [
      "Product Discovery و User Research",
      "Roadmapping و Prioritization",
      "التعاون مع Engineering و Design",
      "Data Analytics و Metrics",
      "Agile & Scrum",
      "Product Strategy",
    ],
  },
  {
    name: "مسار Growth Marketer",
    duration: "3 أشهر",
    description: "لمن يريد التخصص في تسويق ونمو الشركات التقنية",
    topics: [
      "Growth Hacking Fundamentals",
      "SEO و Content Marketing",
      "Performance Marketing (Google, Meta)",
      "Email & Retention Marketing",
      "Analytics & A/B Testing",
      "Community Building",
    ],
  },
  {
    name: "مسار Innovation Consultant",
    duration: "4 أشهر",
    description: "لمساعدة الشركات الكبيرة في التحول الرقمي والابتكار",
    topics: [
      "Corporate Innovation Frameworks",
      "Digital Transformation",
      "Design Sprints",
      "Change Management",
      "Innovation Metrics",
      "Ecosystem Building",
    ],
  },
];

const phases = [
  {
    phase: "الأسابيع 1-4: الأساسيات",
    topics: [
      "مقدمة في ريادة الأعمال التقنية",
      "Design Thinking ورش عمل",
      "فهم المشاكل والعملاء",
      "Business Model Canvas",
      "Lean Startup Methodology",
    ],
  },
  {
    phase: "الأسابيع 5-8: البناء",
    topics: [
      "تطوير MVP السريع",
      "No-Code/Low-Code Tools",
      "UX/UI للمؤسسين",
      "Early Customer Acquisition",
      "Metrics that Matter",
    ],
  },
  {
    phase: "الأسابيع 9-12: النمو",
    topics: [
      "Product-Market Fit",
      "Growth Marketing Strategies",
      "Unit Economics",
      "Fundraising Basics",
      "Pitching Masterclass",
    ],
  },
  {
    phase: "الأسابيع 13-20: التوسع",
    topics: [
      "بناء فريق قوي",
      "Scaling Operations",
      "المبيعات B2B/B2C",
      "Legal & Compliance",
      "International Expansion",
    ],
  },
  {
    phase: "الأسابيع 21-24: الإطلاق",
    topics: [
      "استراتيجية الإطلاق",
      "PR & Media Relations",
      "Investor Pitch Day",
      "Post-Launch Optimization",
      "Long-term Strategy",
    ],
  },
];

const requirements = [
  "شغف بريادة الأعمال والابتكار",
  "فكرة مشروع أو مشكلة تريد حلها (ليس إلزامياً)",
  "استعداد للعمل 30+ ساعة أسبوعياً",
  "خلفية في التقنية أو الأعمال (مفيدة لكن ليست إلزامية)",
  "القدرة على العمل في فريق والتكيف السريع",
];

const applicationSteps = [
  {
    title: "التقديم والفكرة",
    description:
      "أخبرنا عن فكرتك أو المشكلة التي تريد حلها. إذا لم يكن لديك فكرة، أخبرنا عن شغفك واهتماماتك.",
  },
  {
    title: "مقابلة الدافع",
    description:
      "دردشة غير رسمية لفهم دوافعك، أهدافك، ولماذا تريد الانضمام لـ The Garage.",
  },
  {
    title: "تحدي التفكير التصميمي",
    description:
      "حل مشكلة افتراضية باستخدام Design Thinking في ورشة عمل جماعية مدتها ساعتين.",
  },
  {
    title: "القبول وتشكيل الفرق",
    description:
      "إذا كنت مقبولاً، سنساعدك في إيجاد co-founders أو الانضمام لفريق موجود.",
  },
  {
    title: "Kickoff و Onboarding",
    description:
      "ابدأ الرحلة مع orientation week وقابل mentors وشبكة The Garage.",
  },
];

const faqs = [
  {
    question: "هل أحتاج إلى فكرة جاهزة للتقديم؟",
    answer:
      "لا! حوالي 40% من المقبولين ينضمون بدون فكرة محددة. خلال الأسابيع الأولى، ستمر بورش Design Thinking لاكتشاف مشاكل حقيقية وتوليد أفكار. يمكنك أيضاً الانضمام لفريق موجود.",
  },
  {
    question: "هل أحتاج إلى مهارات تقنية للبرمجة؟",
    answer:
      "ليس بالضرورة. نعلمك استخدام أدوات No-Code/Low-Code لبناء MVPs بدون برمجة. إذا كنت مبرمجاً، هذا رائع! إذا لم تكن كذلك، سنساعدك في إيجاد co-founder تقني أو نعلمك الأساسيات.",
  },
  {
    question: "هل The Garage يستثمر في المشاريع؟",
    answer:
      "نعم! أفضل المشاريع في كل دفعة تحصل على seed funding يصل إلى 100,000 ريال مقابل equity بسيط (5-7%). لدينا أيضاً صندوق تسريع ومنح تصل إلى 20,000 ريال للنماذج الأولية.",
  },
  {
    question: "ما الفرق بين The Garage والحاضنات الأخرى؟",
    answer:
      "The Garage ليس مجرد حاضنة - إنه نظام بيئي كامل. نجمع التعليم العملي + الإرشاد المكثف + التمويل + مساحة عمل مشتركة + شبكة قوية. التركيز على التنفيذ والإطلاق، ليس فقط التخطيط.",
  },
  {
    question: "هل يمكنني الاستمرار في وظيفتي أثناء البرنامج؟",
    answer:
      "البرنامج يتطلب التزاماً كبيراً (30+ ساعة أسبوعياً). معظم المقبولين يتفرغون كلياً أو يعملون part-time. إذا كانت وظيفتك مرنة وتستطيع إدارة الوقت، يمكنك لكن التفرغ يزيد فرص النجاح.",
  },
  {
    question: "ماذا يحدث بعد التخرج؟",
    answer:
      "تستمر علاقتنا! تصبح جزءاً من شبكة خريجي The Garage مع وصول مستمر للـ mentors، مساحة العمل، والفعاليات. نساعد في جولات التمويل التالية ونوفر خدمات post-program support مثل المحاسبة والقانون.",
  },
];

const partners = [
  { name: "Google Cloud", icon: SiGoogle },
  { name: "Microsoft", icon: MicrosoftIcon },
  { name: "Figma", icon: SiFigma },
  { name: "Notion", icon: SiNotion },
  { name: "Slack", icon: SiSlack },
  { name: "Stripe", icon: SiStripe },
];

const stats = [
  { label: "شركة ناشئة تم إطلاقها", value: "+120" },
  { label: "رائد أعمال خريج", value: "+350" },
  { label: "تمويل جمعته الشركات", value: "45M ريال" },
  { label: "معدل البقاء بعد سنتين", value: "78%" },
];

const successStories = [
  {
    name: "تطبيق صحتي",
    description: "منصة صحة رقمية تربط المرضى بالأطباء",
    achievement: "جمع 5M ريال، 100K مستخدم",
  },
  {
    name: "تعلم بالعربي",
    description: "منصة تعليم إلكتروني باللغة العربية",
    achievement: "استحوذت عليها شركة عالمية 2025",
  },
  {
    name: "متجرك",
    description: "حل e-commerce للمتاجر الصغيرة",
    achievement: "15K متجر نشط، profitable منذ السنة الأولى",
  },
];

export default function GaragePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <Rocket className="w-20 h-20 text-white" />
            </div>
            <Badge variant="secondary" className="mb-4 bg-orange-500/20 text-orange-100 border-orange-400">
              The Garage
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              حول فكرتك إلى شركة ناشئة ناجحة
            </h1>
            <p className="text-xl text-gray-100 mb-8">
              مركز الابتكار وريادة الأعمال حيث تتحول الأفكار إلى شركات حقيقية.
              احصل على تدريب، إرشاد، تمويل، ومساحة عمل لبناء الشركة التي طالما
              حلمت بها.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100" asChild>
                <Link href="/register">
                  ابدأ رحلتك الريادية
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                احضر Demo Day القادم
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
                <div className="text-3xl font-bold text-orange-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              البرامج والمسارات
            </h2>
            <p className="text-lg text-muted-foreground">
              اختر البرنامج المناسب لمرحلتك الريادية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-2 hover:border-orange-500"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <program.icon className="w-7 h-7 text-orange-600" />
                  </div>
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="mb-3">
                    {program.duration}
                  </Badge>
                  <Badge variant="secondary" className="mb-3 mr-2">
                    {program.stage}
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

      {/* Tracks Detail */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              مسارات التخصص
            </h2>
            <p className="text-lg text-muted-foreground">
              اختر المسار الذي يناسب طموحاتك المهنية
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {tracks.map((track, index) => (
              <Card key={index} className="border-2 hover:border-orange-500 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-2">{track.name}</CardTitle>
                      <Badge variant="outline">{track.duration}</Badge>
                    </div>
                    <Lightbulb className="w-8 h-8 text-orange-600" />
                  </div>
                  <p className="text-muted-foreground mt-4">{track.description}</p>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-3">ما ستتعلمه:</h4>
                  <ul className="space-y-2">
                    {track.topics.map((topic, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              رحلة بناء الشركة - 6 أشهر
            </h2>
            <p className="text-lg text-muted-foreground">
              من الفكرة إلى الإطلاق والتمويل في نصف سنة
            </p>
          </div>

          <Tabs defaultValue="phase-0" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              {phases.map((_, index) => (
                <TabsTrigger key={index} value={`phase-${index}`}>
                  المرحلة {index + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {phases.map((phase, index) => (
              <TabsContent key={index} value={`phase-${index}`}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{phase.phase}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {phase.topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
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

      {/* What You Get */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ما الذي تحصل عليه في The Garage؟
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Brain className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>إرشاد مكثف</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  1-on-1 mentoring أسبوعي مع رواد أعمال ناجحين، مستثمرين،
                  وخبراء في مجالك. أكثر من 50 mentor متاحين للدعم.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>تمويل أولي</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  منح تصل إلى 20K ريال للنماذج الأولية وfunding يصل إلى 100K
                  ريال لأفضل المشاريع. اتصال مباشر بشبكة مستثمرين.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>مساحة عمل مشتركة</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  مكاتب 24/7 في قلب الرياض مع قاعات اجتماعات، استوديو تصوير،
                  ومساحات تعاون. قهوة وإنترنت مجانيان!
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>أدوات وخصومات</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  خصومات وحسابات مجانية على AWS، Azure، Stripe، Figma، Notion،
                  وأكثر من 50 أداة بقيمة +$100K.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>ورش ومحاضرات</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  محاضرات أسبوعية من قادة الصناعة، ورش عمل عملية، وفعاليات
                  networking مع المستثمرين ورواد الأعمال.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Briefcase className="w-10 h-10 text-orange-600 mb-3" />
                <CardTitle>شبكة دائمة</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  انضم لمجتمع 350+ رائد أعمال خريج، وصول مستمر للموارد حتى
                  بعد التخرج، ودعم في جولات التمويل المستقبلية.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              قصص نجاح من The Garage
            </h2>
            <p className="text-lg text-muted-foreground">
              شركات ناشئة بدأت من هنا
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <Card key={index} className="border-2 border-orange-200">
                <CardHeader>
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                    <Rocket className="w-6 h-6 text-orange-600" />
                  </div>
                  <CardTitle>{story.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{story.description}</p>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    {story.achievement}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Application */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <h2 className="text-3xl font-bold mb-6">من يجب أن يتقدم؟</h2>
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
                  <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-orange-900">
                      <strong>ملاحظة:</strong> نبحث عن الشغف والالتزام أكثر من
                      الخلفية. إذا كنت مستعداً للتعلم والعمل بجد، نريد أن نسمع
                      منك!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Application Process */}
            <div>
              <h2 className="text-3xl font-bold mb-6">عملية القبول</h2>
              <div className="space-y-4">
                {applicationSteps.map((step, index) => (
                  <Card key={index} className="border-l-4 border-l-orange-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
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
          <h2 className="text-3xl font-bold mb-4">شركاء النجاح</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            نتعاون مع أفضل الشركات لتوفير أدوات وخصومات حصرية
          </p>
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
              كل ما تحتاج معرفته عن The Garage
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
      <section className="py-20 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Rocket className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            حول حلمك إلى واقع
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            انضم لـ The Garage وابنِ الشركة التي طالما حلمت بها
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-5 h-5" />
            <span>الدفعة القادمة: أبريل 2026 - 30 مقعد فقط</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100" asChild>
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
              احجز جلسة استشارية مجانية
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
