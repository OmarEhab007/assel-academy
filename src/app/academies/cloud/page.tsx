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
  Cloud,
  Server,
  Shield,
  Database,
  CheckCircle,
  Calendar,
  Zap,
  Globe,
  Lock,
  TrendingUp,
  Code,
  Network,
} from "lucide-react";
import Link from "next/link";
import { AzureIcon } from "@/components/icons/brand-icons";
import {
  SiAmazonwebservices,
  SiGooglecloud,
  SiKubernetes,
  SiDocker,
  SiTerraform,
} from "react-icons/si";

const programs = [
  {
    title: "مهندس AWS المعتمد",
    duration: "5 أشهر",
    description:
      "احصل على شهادات AWS (Solutions Architect و Developer) وأتقن خدمات AWS الأساسية.",
    icon: Cloud,
    certifications: ["AWS Solutions Architect", "AWS Developer Associate"],
  },
  {
    title: "مهندس Azure المعتمد",
    duration: "5 أشهر",
    description:
      "تعلم Microsoft Azure واحصل على شهادات Azure Administrator و Developer Associate.",
    icon: Server,
    certifications: ["Azure Administrator", "Azure Developer"],
  },
  {
    title: "مهندس Google Cloud",
    duration: "4 أشهر",
    description:
      "أتقن Google Cloud Platform واحصل على شهادة Associate Cloud Engineer.",
    icon: Database,
    certifications: ["GCP Associate Engineer"],
  },
  {
    title: "أمن السحابة والامتثال",
    duration: "3 أشهر",
    description:
      "تخصص في أمن السحابة، IAM، الامتثال، والحوكمة عبر جميع المنصات السحابية.",
    icon: Shield,
    certifications: ["Cloud Security Specialist"],
  },
];

const curriculum = [
  {
    module: "أساسيات الحوسبة السحابية",
    duration: "3 أسابيع",
    topics: [
      "مقدمة في الحوسبة السحابية (IaaS, PaaS, SaaS)",
      "نماذج النشر السحابي (عامة، خاصة، هجينة)",
      "اقتصاديات السحابة وتحسين التكلفة",
      "اختيار مزود السحابة المناسب",
      "Cloud Native مقابل Cloud Migration",
    ],
  },
  {
    module: "AWS الأساسية",
    duration: "6 أسابيع",
    topics: [
      "EC2، S3، RDS، Lambda",
      "VPC والشبكات",
      "IAM والأمان",
      "CloudFormation و Infrastructure as Code",
      "مراقبة مع CloudWatch",
    ],
  },
  {
    module: "Microsoft Azure",
    duration: "6 أسابيع",
    topics: [
      "Azure Virtual Machines و App Services",
      "Azure Storage و Databases",
      "Azure Active Directory",
      "Azure DevOps و CI/CD",
      "Azure Functions و Serverless",
    ],
  },
  {
    module: "Google Cloud Platform",
    duration: "5 أسابيع",
    topics: [
      "Compute Engine و App Engine",
      "Cloud Storage و BigQuery",
      "GKE و Kubernetes",
      "Cloud Functions و Cloud Run",
      "Monitoring و Logging",
    ],
  },
  {
    module: "الحاويات والأوركسترا",
    duration: "4 أسابيع",
    topics: [
      "Docker الأساسي والمتقدم",
      "Kubernetes الأساسيات",
      "Helm Charts",
      "Service Mesh (Istio)",
      "Microservices على السحابة",
    ],
  },
  {
    module: "DevOps والأتمتة",
    duration: "4 أسابيع",
    topics: [
      "CI/CD Pipelines",
      "Terraform و Ansible",
      "GitOps مع ArgoCD",
      "Monitoring و Observability",
      "Incident Management",
    ],
  },
  {
    module: "أمن السحابة",
    duration: "3 أسابيع",
    topics: [
      "Cloud Security Best Practices",
      "Identity و Access Management",
      "التشفير والمفاتيح",
      "Compliance و Governance",
      "Threat Detection و Response",
    ],
  },
  {
    module: "مشروع التخرج",
    duration: "3 أسابيع",
    topics: [
      "تصميم بنية سحابية متعددة المستويات",
      "تطبيق CI/CD كامل",
      "High Availability و Disaster Recovery",
      "تحسين التكلفة والأداء",
      "عرض تقديمي وتوثيق",
    ],
  },
];

const requirements = [
  "معرفة أساسية بأنظمة Linux/Unix",
  "فهم مبادئ الشبكات الأساسية",
  "خبرة في أي لغة برمجة (Python، JavaScript، أو Go يفضل)",
  "فهم مبادئ تطوير البرمجيات",
  "شهادة جامعية في علوم الحاسب أو خبرة عملية معادلة",
];

const applicationSteps = [
  {
    title: "التقديم الأولي",
    description:
      "قدم طلبك عبر الإنترنت مع سيرتك الذاتية وخطاب دافع يوضح اهتمامك بالسحابة.",
  },
  {
    title: "التقييم التقني",
    description:
      "أكمل اختباراً تقنياً يغطي الشبكات، Linux، ومفاهيم البرمجة الأساسية.",
  },
  {
    title: "مقابلة فنية",
    description:
      "ناقش خبرتك التقنية، أهدافك المهنية، وحل مشكلة سحابية افتراضية.",
  },
  {
    title: "اختيار المسار",
    description:
      "اختر مسارك السحابي (AWS، Azure، GCP) بناءً على اهتماماتك وأهداف السوق.",
  },
  {
    title: "التأكيد والبدء",
    description:
      "أكمل التسجيل، احصل على credits سحابية مجانية، وابدأ رحلتك السحابية!",
  },
];

const faqs = [
  {
    question: "هل أحتاج إلى خلفية في هندسة البرمجيات؟",
    answer:
      "خلفية في البرمجة أو إدارة الأنظمة مفيدة لكن ليست إلزامية. البرنامج مصمم لمن لديهم خبرة تقنية أساسية ويريدون التخصص في السحابة. نوفر دورات تحضيرية للذين يحتاجون إلى تقوية المهارات الأساسية.",
  },
  {
    question: "هل سأحصل على شهادات رسمية؟",
    answer:
      "نعم! البرنامج يحضرك لشهادات رسمية من AWS و Microsoft و Google Cloud. تكلفة امتحانات الشهادة الأولى مشمولة في الرسوم الدراسية. معظم طلابنا يحصلون على 2-3 شهادات خلال البرنامج.",
  },
  {
    question: "كم تكلف موارد السحابة أثناء التعلم؟",
    answer:
      "نوفر credits سحابية مجانية بقيمة 500$ لكل طالب من خلال شراكاتنا مع AWS، Azure، و GCP. هذا يكفي لكل المشاريع والتجارب طوال البرنامج دون أي تكلفة إضافية عليك.",
  },
  {
    question: "هل يمكنني العمل أثناء البرنامج؟",
    answer:
      "البرنامج مرن ومصمم للمحترفين العاملين. الدروس مسائية (6-9 مساءً) والعمل المخبري في عطل نهاية الأسبوع. ستحتاج حوالي 20-25 ساعة أسبوعياً للدروس والمشاريع.",
  },
  {
    question: "ما الفرق بين AWS و Azure و GCP؟",
    answer:
      "AWS هي الأكثر شيوعاً بحصة سوقية 32%، لديها أكثر الخدمات. Azure تتكامل بشكل ممتاز مع منتجات Microsoft وقوية في الشركات. GCP تتفوق في Big Data و Machine Learning. نعلمك المبادئ العامة ثم تتخصص في واحدة.",
  },
  {
    question: "ما هي فرص العمل بعد التخرج؟",
    answer:
      "الطلب على مهندسي السحابة عالي جداً! خريجونا يعملون كـ Cloud Engineers، DevOps Engineers، Solutions Architects، و Cloud Security Specialists برواتب تبدأ من 15,000 ريال شهرياً. شبكة شركائنا تشمل +120 شركة توظف.",
  },
];

const partners = [
  { name: "Amazon AWS", icon: SiAmazonwebservices },
  { name: "Microsoft Azure", icon: AzureIcon },
  { name: "Google Cloud", icon: SiGooglecloud },
  { name: "Kubernetes", icon: SiKubernetes },
  { name: "Docker", icon: SiDocker },
  { name: "Terraform", icon: SiTerraform },
];

const stats = [
  { label: "شهادات حصل عليها الخريجون", value: "+450" },
  { label: "خريج", value: "+380" },
  { label: "معدل التوظيف خلال 3 أشهر", value: "95%" },
  { label: "متوسط زيادة الراتب", value: "+65%" },
];

export default function CloudAcademyPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-cyan-900 to-teal-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <Cloud className="w-20 h-20 text-white" />
            </div>
            <Badge variant="secondary" className="mb-4 bg-cyan-500/20 text-cyan-100 border-cyan-400">
              أكاديمية السحابة
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              أتقن هندسة السحابة والحصول على شهادات عالمية
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              تدريب شامل على AWS و Azure و Google Cloud مع التحضير لشهادات
              رسمية. انضم إلى أسرع المجالات نمواً في التقنية واحصل على وظيفة
              مهندس سحابة بعد 5-6 أشهر.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700" asChild>
                <Link href="/register">
                  ابدأ رحلتك السحابية
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                تحميل الدليل الشامل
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
                <div className="text-3xl font-bold text-cyan-400 mb-1">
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
              مسارات التخصص السحابي
            </h2>
            <p className="text-lg text-muted-foreground">
              اختر مسارك وتخصص في واحدة أو أكثر من منصات السحابة الرائدة
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-2 hover:border-cyan-500"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                    <program.icon className="w-7 h-7 text-cyan-600" />
                  </div>
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="mb-3">
                    {program.duration}
                  </Badge>
                  <p className="text-muted-foreground text-sm mb-4">
                    {program.description}
                  </p>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-muted-foreground">
                      الشهادات:
                    </p>
                    {program.certifications.map((cert, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="text-xs mr-1 mb-1"
                      >
                        {cert}
                      </Badge>
                    ))}
                  </div>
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
              المنهج الشامل - 6 أشهر
            </h2>
            <p className="text-lg text-muted-foreground">
              من الأساسيات إلى الشهادات الاحترافية في وقت قياسي
            </p>
          </div>

          <Tabs defaultValue="module-0" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 mb-8">
              {curriculum.map((_, index) => (
                <TabsTrigger key={index} value={`module-${index}`}>
                  {index + 1}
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
                          <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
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

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا أكاديمية السحابة؟
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <Zap className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>تعلم سريع ومكثف</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  احصل على شهادات معترف بها عالمياً في نصف الوقت المعتاد مع
                  منهج مكثف وعملي يركز على المهارات المطلوبة في السوق.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <TrendingUp className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>رواتب مرتفعة</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  مهندسو السحابة من أعلى التخصصات دخلاً. متوسط رواتب خريجينا
                  يبدأ من 15,000 ريال ويصل إلى 35,000 ريال مع الخبرة.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <Network className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>شبكة توظيف قوية</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  95% من خريجينا يحصلون على وظائف خلال 3 أشهر من التخرج من
                  خلال شبكة شركائنا التي تضم أكثر من 120 شركة.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <Globe className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>منصات متعددة</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  تعلم AWS و Azure و GCP لتصبح متعدد المهارات ومرن في سوق
                  العمل. معرفة منصات متعددة تزيد قيمتك في السوق.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <Lock className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>تخصص الأمان</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  تعلم أمن السحابة والامتثال - التخصص الأسرع نمواً والأعلى
                  طلباً في المجال مع رواتب premium.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-cyan-500 transition-colors">
              <CardHeader>
                <Code className="w-10 h-10 text-cyan-600 mb-3" />
                <CardTitle>مشاريع حقيقية</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  بناء بنية سحابية كاملة لشركات حقيقية خلال البرنامج. احصل على
                  portfolio قوي يثبت مهاراتك للموظفين.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements & Application */}
      <section className="py-20 bg-slate-50">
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
                  <div className="mt-6 p-4 bg-cyan-50 rounded-lg">
                    <p className="text-sm text-cyan-900">
                      <strong>دورة تحضيرية مجانية:</strong> نوفر دورة تحضيرية
                      مجانية مدتها أسبوعان تغطي Linux والشبكات والبرمجة
                      الأساسية لمن يحتاجها.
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
                  <Card key={index} className="border-l-4 border-l-cyan-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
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
          <h2 className="text-3xl font-bold mb-4">شركاء التقنية والتدريب</h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            نتعاون مع أكبر مزودي الخدمات السحابية لتوفير أفضل تجربة تعليمية
            وشهادات معترف بها عالمياً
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
              كل ما تحتاج معرفته عن أكاديمية السحابة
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
      <section className="py-20 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Cloud className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ابدأ مسيرتك كمهندس سحابة اليوم
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            انضم لأكثر من 380 خريج حصلوا على وظائف مرموقة في أفضل الشركات
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <Calendar className="w-5 h-5" />
            <span>الدفعة القادمة: مارس 2026</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">
                سجل الآن - مقاعد محدودة
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              تحدث مع مستشار تقني
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
