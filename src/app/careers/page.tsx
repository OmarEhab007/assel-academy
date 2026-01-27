import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Heart,
  Lightbulb,
  Trophy,
  GraduationCap,
  Coffee,
  Globe,
  Zap,
  Shield,
} from "lucide-react";
import Link from "next/link";

const openPositions = [
  {
    title: "مدرب أول - تطوير الويب الكامل",
    department: "التعليم",
    location: "الرياض",
    type: "دوام كامل",
    experience: "5+ سنوات",
    description: "نبحث عن مطور ويب كامل متمرس للانضمام إلى فريق التدريب لدينا وإلهام الجيل القادم من المطورين.",
  },
  {
    title: "مهندس أمن سيبراني",
    department: "التقنية",
    location: "الرياض",
    type: "دوام كامل",
    experience: "3+ سنوات",
    description: "حماية البنية التحتية لمنصتنا وإعداد محتوى تدريبي في الأمن السيبراني.",
  },
  {
    title: "مصمم تجربة مستخدم أول",
    department: "التصميم",
    location: "الرياض / عن بعد",
    type: "دوام كامل",
    experience: "4+ سنوات",
    description: "قيادة تصميم تجارب تعليمية جذابة عبر منصاتنا الرقمية.",
  },
  {
    title: "مدير علاقات الشركات",
    department: "الشراكات",
    location: "الرياض",
    type: "دوام كامل",
    experience: "5+ سنوات",
    description: "بناء وإدارة علاقات مع شركاء الصناعة وشركات التوظيف.",
  },
  {
    title: "عالم بيانات",
    department: "التحليلات",
    location: "الرياض",
    type: "دوام كامل",
    experience: "3+ سنوات",
    description: "تحليل بيانات الطلاب وتحسين نتائج التعلم من خلال رؤى مدفوعة بالبيانات.",
  },
  {
    title: "مدرب - الذكاء الاصطناعي وتعلم الآلة",
    department: "التعليم",
    location: "الرياض",
    type: "دوام كامل",
    experience: "4+ سنوات",
    description: "تدريب طلابنا على أحدث تقنيات الذكاء الاصطناعي وتعلم الآلة.",
  },
  {
    title: "مطور منصات تعليمية",
    department: "التقنية",
    location: "الرياض / عن بعد",
    type: "دوام كامل",
    experience: "3+ سنوات",
    description: "تطوير وصيانة منصات التعلم الإلكتروني والأدوات التفاعلية.",
  },
  {
    title: "منسق برامج الشباب",
    department: "مدارس أصيل",
    location: "جدة",
    type: "دوام كامل",
    experience: "2+ سنوات",
    description: "إدارة وتنسيق برامج التقنية للشباب في فرع جدة الجديد.",
  },
];

const benefits = [
  {
    icon: DollarSign,
    title: "رواتب تنافسية",
    description: "حزم تعويضات تنافسية مع مراجعات سنوية للأداء",
  },
  {
    icon: Heart,
    title: "تأمين صحي شامل",
    description: "تغطية طبية كاملة لك ولعائلتك",
  },
  {
    icon: GraduationCap,
    title: "تطوير مهني",
    description: "ميزانية للدورات التدريبية والشهادات والمؤتمرات",
  },
  {
    icon: Coffee,
    title: "مرونة في العمل",
    description: "ساعات عمل مرنة وخيارات العمل عن بعد",
  },
  {
    icon: Globe,
    title: "بيئة عالمية",
    description: "فرص للتعاون مع شركاء دوليين",
  },
  {
    icon: Trophy,
    title: "ثقافة الابتكار",
    description: "بيئة تشجع الإبداع والأفكار الجديدة",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "الابتكار",
    description: "نتبنى الأفكار الجديدة ونبحث باستمرار عن طرق أفضل للتعليم",
  },
  {
    icon: Users,
    title: "التعاون",
    description: "نعمل معاً لتحقيق أهداف مشتركة ونحتفل بنجاحات بعضنا",
  },
  {
    icon: Zap,
    title: "التميز",
    description: "نسعى للجودة في كل ما نقوم به ولا نقبل بأقل من الأفضل",
  },
  {
    icon: Shield,
    title: "النزاهة",
    description: "نتصرف بأمانة وشفافية في جميع تعاملاتنا",
  },
];

const hiringProcess = [
  {
    step: "1",
    title: "التقديم",
    description: "أرسل سيرتك الذاتية ورسالة تعريفية عبر نموذج التقديم",
  },
  {
    step: "2",
    title: "الفحص الأولي",
    description: "يراجع فريق الموارد البشرية طلبك خلال أسبوع واحد",
  },
  {
    step: "3",
    title: "المقابلة التقنية",
    description: "مقابلة مع رئيس القسم لتقييم المهارات والخبرة",
  },
  {
    step: "4",
    title: "التقييم العملي",
    description: "اختبار عملي أو عرض تقديمي حسب الوظيفة",
  },
  {
    step: "5",
    title: "المقابلة النهائية",
    description: "لقاء مع فريق القيادة ومناقشة التفاصيل",
  },
  {
    step: "6",
    title: "العرض",
    description: "نقدم عرض العمل ونرحب بك في فريق أصيل!",
  },
];

export default function CareersPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              انضم إلى فريقنا
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              الوظائف في أصيل
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              ساعد في تشكيل مستقبل التعليم التقني في المملكة العربية السعودية.
              انضم إلى فريق من المبدعين والمبتكرين الملتزمين بتمكين الجيل القادم.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#positions">
                استكشف الوظائف المتاحة
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Work at Assel */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا أكاديمية أصيل؟
            </h2>
            <p className="text-lg text-muted-foreground">
              نحن أكثر من مجرد أكاديمية - نحن حركة لتحويل التعليم التقني في المنطقة.
              انضم إلينا وكن جزءاً من شيء أكبر.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50 rounded-2xl p-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm text-muted-foreground">أعضاء الفريق</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">15</div>
              <div className="text-sm text-muted-foreground">جنسية مختلفة</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">4.8/5</div>
              <div className="text-sm text-muted-foreground">تقييم الموظفين</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">معدل الاحتفاظ</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              المزايا والفوائد
            </h2>
            <p className="text-lg text-muted-foreground">
              نحن نقدر موظفينا ونستثمر في رفاهيتهم ونموهم المهني.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الوظائف المتاحة
            </h2>
            <p className="text-lg text-muted-foreground">
              لدينا {openPositions.length} وظيفة مفتوحة عبر مختلف الأقسام. اعثر على الفرصة المناسبة لك.
            </p>
          </div>

          <div className="space-y-4">
            {openPositions.map((position, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold">{position.title}</h3>
                        <Badge variant="secondary">{position.department}</Badge>
                      </div>
                      <p className="text-muted-foreground mb-4">{position.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{position.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{position.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          <span>{position.experience}</span>
                        </div>
                      </div>
                    </div>
                    <Button className="lg:self-start">
                      قدم الآن
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              لم تجد الوظيفة المناسبة؟ أرسل لنا سيرتك الذاتية وسنتواصل معك عند توفر فرص مناسبة.
            </p>
            <Button variant="outline" size="lg">
              أرسل سيرتك الذاتية
            </Button>
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              عملية التوظيف
            </h2>
            <p className="text-lg text-muted-foreground">
              عملية توظيف شفافة ومنظمة لضمان تجربة إيجابية لجميع المتقدمين.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hiringProcess.map((process, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-sm h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center font-bold text-xl">
                      {process.step}
                    </div>
                    <h3 className="font-bold text-lg">{process.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">{process.description}</p>
                </div>
                {index < hiringProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -left-3 w-6 h-0.5 bg-primary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            مستعد لإحداث تأثير؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم إلى فريق أصيل وساعد في تمكين آلاف الطلاب لتحقيق أحلامهم التقنية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="#positions">
                استكشف الوظائف
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/contact">تواصل معنا</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
