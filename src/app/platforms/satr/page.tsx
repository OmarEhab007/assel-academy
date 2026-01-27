"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  BookOpen,
  Users,
  Award,
  Play,
  Clock,
  Star,
  CheckCircle,
  Globe,
  Smartphone,
  TrendingUp,
  Target,
  GraduationCap,
  Code,
  Brain,
  Cloud,
  Shield,
  Database,
  Layout,
  Quote,
} from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "البرمجة", courses: 120, icon: Code, color: "bg-blue-500" },
  { name: "الذكاء الاصطناعي", courses: 42, icon: Brain, color: "bg-purple-500" },
  { name: "الحوسبة السحابية", courses: 35, icon: Cloud, color: "bg-orange-500" },
  { name: "الأمن السيبراني", courses: 38, icon: Shield, color: "bg-green-500" },
  { name: "علوم البيانات", courses: 45, icon: Database, color: "bg-cyan-500" },
  { name: "تطوير التطبيقات", courses: 28, icon: Smartphone, color: "bg-pink-500" },
];

const featuredCourses = [
  {
    title: "بايثون للمبتدئين",
    instructor: "أحمد القحطاني",
    rating: 4.9,
    students: 15000,
    duration: "12 ساعة",
    level: "مبتدئ",
    category: "البرمجة",
    thumbnail: "🐍",
  },
  {
    title: "مقدمة في تعلم الآلة",
    instructor: "د. سارة محمد",
    rating: 4.8,
    students: 8500,
    duration: "20 ساعة",
    level: "متوسط",
    category: "الذكاء الاصطناعي",
    thumbnail: "🤖",
  },
  {
    title: "معسكر تطوير الويب",
    instructor: "عمر حسن",
    rating: 4.9,
    students: 12000,
    duration: "40 ساعة",
    level: "مبتدئ",
    category: "تطوير الويب",
    thumbnail: "🌐",
  },
  {
    title: "أساسيات الأمن السيبراني",
    instructor: "فاطمة السالم",
    rating: 4.7,
    students: 6200,
    duration: "15 ساعة",
    level: "مبتدئ",
    category: "الأمان",
    thumbnail: "🔒",
  },
  {
    title: "التعلم العميق المتقدم",
    instructor: "د. محمد العتيبي",
    rating: 4.9,
    students: 5800,
    duration: "35 ساعة",
    level: "متقدم",
    category: "الذكاء الاصطناعي",
    thumbnail: "🧠",
  },
  {
    title: "AWS للمطورين",
    instructor: "خالد الشمري",
    rating: 4.8,
    students: 7300,
    duration: "25 ساعة",
    level: "متوسط",
    category: "السحابة",
    thumbnail: "☁️",
  },
  {
    title: "تحليل البيانات بـ Python",
    instructor: "نورة الدوسري",
    rating: 4.7,
    students: 9200,
    duration: "18 ساعة",
    level: "مبتدئ",
    category: "علوم البيانات",
    thumbnail: "📊",
  },
  {
    title: "React Native للجوال",
    instructor: "عبدالله المطيري",
    rating: 4.6,
    students: 4100,
    duration: "22 ساعة",
    level: "متوسط",
    category: "تطوير التطبيقات",
    thumbnail: "📱",
  },
];

const learningPaths = [
  {
    title: "مسار مطور الويب الشامل",
    description: "من الأساسيات إلى الاحتراف في تطوير تطبيقات الويب الحديثة",
    courses: 12,
    duration: "6 أشهر",
    icon: Layout,
    color: "bg-blue-500",
  },
  {
    title: "مسار مهندس الذكاء الاصطناعي",
    description: "تعلم تقنيات التعلم الآلي والشبكات العصبية والتطبيقات العملية",
    courses: 15,
    duration: "8 أشهر",
    icon: Brain,
    color: "bg-purple-500",
  },
  {
    title: "مسار محلل البيانات",
    description: "تحليل البيانات والإحصاء والتصور لاتخاذ قرارات مبنية على البيانات",
    courses: 10,
    duration: "5 أشهر",
    icon: TrendingUp,
    color: "bg-cyan-500",
  },
  {
    title: "مسار مهندس الأمن السيبراني",
    description: "احترف حماية الأنظمة والشبكات من التهديدات الإلكترونية",
    courses: 14,
    duration: "7 أشهر",
    icon: Shield,
    color: "bg-green-500",
  },
];

const features = [
  {
    icon: BookOpen,
    title: "+500 دورة مجانية",
    description: "محتوى بالعربية والإنجليزية في جميع التخصصات التقنية",
  },
  {
    icon: Clock,
    title: "تعلم بوتيرتك",
    description: "وصول غير محدود على مدار 24/7 من أي مكان",
  },
  {
    icon: Smartphone,
    title: "متوافق مع الجوال",
    description: "تطبيق جوال لتعلم أثناء التنقل وتزامن التقدم",
  },
  {
    icon: Award,
    title: "شهادات إتمام",
    description: "احصل على شهادات موثقة عند إكمال الدورات",
  },
  {
    icon: Target,
    title: "تتبع التقدم",
    description: "راقب تقدمك وحدد أهدافاً تعليمية قابلة للقياس",
  },
  {
    icon: Users,
    title: "مجتمع نشط",
    description: "تواصل مع المتعلمين والمدربين في منتديات النقاش",
  },
];

const stats = [
  { value: "+1.3 مليون", label: "متعلم نشط" },
  { value: "+500", label: "دورة مجانية" },
  { value: "+50", label: "مسار تعليمي" },
  { value: "+100,000", label: "ساعة محتوى" },
];

const testimonials = [
  {
    name: "محمد السعيد",
    role: "مطور برمجيات",
    company: "شركة تقنية رائدة",
    content: "منصة سطر غيرت مسيرتي المهنية تماماً. بدأت من الصفر وأصبحت الآن مطوراً محترفاً بفضل الدورات المتميزة والمحتوى العملي.",
    rating: 5,
  },
  {
    name: "نورة العتيبي",
    role: "محللة بيانات",
    company: "مؤسسة حكومية",
    content: "المحتوى العربي عالي الجودة ومناسب جداً للمبتدئين. استطعت تعلم تحليل البيانات وتطبيقه في عملي خلال أشهر قليلة.",
    rating: 5,
  },
  {
    name: "عبدالله الشمري",
    role: "مهندس ذكاء اصطناعي",
    company: "شركة ناشئة",
    content: "دورات الذكاء الاصطناعي في سطر من أفضل ما وجدت. شرح واضح، أمثلة عملية، ومشاريع تطبيقية تساعدك على الفهم العميق.",
    rating: 5,
  },
];

const platformFeatures = [
  {
    title: "شهادات معتمدة",
    description: "احصل على شهادات موثقة ومعتمدة عند إتمام الدورات يمكنك مشاركتها مع أصحاب العمل.",
  },
  {
    title: "مشاريع عملية",
    description: "طبق ما تتعلمه مباشرة من خلال مشاريع واقعية تبني بورتفوليو احترافي.",
  },
  {
    title: "تقييمات واختبارات",
    description: "اختبر معرفتك مع تقييمات تفاعلية واختبارات شاملة لكل دورة.",
  },
  {
    title: "دعم المدربين",
    description: "احصل على إجابات لأسئلتك من مدربين خبراء ومجتمع نشط من المتعلمين.",
  },
];

export default function SatrPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 mb-4">
              منصة التعليم المجانية الرائدة
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              منصة سطر للتعلم الإلكتروني
            </h1>
            <p className="text-xl text-white/90 mb-8">
              بوابتك للتعليم التقني المجاني. وصول إلى مئات الدورات في البرمجة
              والذكاء الاصطناعي والأمن السيبراني والمزيد. تعلم بوتيرتك الخاصة، في أي وقت، من أي مكان.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">
                  ابدأ التعلم مجاناً
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                تصفح الدورات
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-teal-900">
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

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              التصنيفات
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              استكشف المجالات التقنية
            </h2>
            <p className="text-lg text-muted-foreground">
              اختر من بين 6 مجالات تقنية رئيسية تحتوي على مئات الدورات المتخصصة.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-all cursor-pointer group hover:border-teal-500">
                <CardContent className="pt-6">
                  <div className={`w-14 h-14 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.courses} دورة متاحة</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Badge variant="secondary" className="mb-4">
                الدورات الأكثر شعبية
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                الدورات المميزة
              </h2>
              <p className="text-lg text-muted-foreground">
                دورات عالية التقييم يحبها مجتمعنا ويوصي بها.
              </p>
            </div>
            <Button variant="outline">عرض جميع الدورات</Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, index) => (
              <Card key={index} className="hover:shadow-lg transition-all group hover:border-teal-500">
                <CardHeader className="pb-2">
                  <div className="w-full h-32 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-lg flex items-center justify-center mb-3 text-5xl">
                    {course.thumbnail}
                  </div>
                  <Badge variant="outline" className="w-fit mb-2">
                    {course.level}
                  </Badge>
                  <CardTitle className="text-lg group-hover:text-teal-600 transition-colors">
                    {course.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {course.instructor}
                  </p>
                  <div className="flex items-center justify-between text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{(course.students / 1000).toFixed(1)} ألف</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              المسارات التعليمية
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              مسارات تعليمية متكاملة
            </h2>
            <p className="text-lg text-muted-foreground">
              اتبع مساراً منظماً من الدورات المترابطة لإتقان مجال تقني كامل.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {learningPaths.map((path, index) => (
              <Card key={index} className="hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 ${path.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <path.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-teal-600 transition-colors">
                        {path.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {path.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{path.courses} دورات</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{path.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                لماذا سطر؟
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                تعلم مهارات التقنية مجاناً
              </h2>
              <p className="text-muted-foreground mb-8">
                سطر توفر تعليماً تقنياً عالي الجودة متاحاً للجميع.
                دوراتنا من إعداد خبراء الصناعة وتغطي أكثر المهارات المطلوبة في سوق العمل.
              </p>
              <div className="space-y-4">
                {platformFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-xl hover:shadow-lg transition-shadow">
                  <feature.icon className="w-8 h-8 text-teal-500 mb-3" />
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              شهادات المتعلمين
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ماذا يقول متعلمونا
            </h2>
            <p className="text-lg text-muted-foreground">
              قصص نجاح حقيقية من متعلمين حولوا مسيرتهم المهنية عبر سطر.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-teal-200 mb-3" />
                  <p className="text-muted-foreground mb-6">
                    "{testimonial.content}"
                  </p>
                  <div className="pt-4 border-t">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-gradient-to-br from-teal-100 to-emerald-100 rounded-2xl p-8 flex items-center justify-center h-80">
                <div className="text-center">
                  <Smartphone className="w-24 h-24 text-teal-600 mx-auto mb-4" />
                  <p className="text-teal-700 font-medium">تطبيق الجوال قريباً</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <Badge variant="secondary" className="mb-4">
                التطبيق الجوال
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                تعلم أثناء التنقل
              </h2>
              <p className="text-muted-foreground mb-8">
                حمل تطبيق سطر على هاتفك وتعلم في أي وقت وأي مكان. تزامن تلقائي للتقدم عبر جميع الأجهزة.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>تنزيل الدروس للمشاهدة دون إنترنت</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>إشعارات لمتابعة تقدمك اليومي</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>واجهة سهلة ومحسنة للجوال</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" disabled>
                  قريباً على App Store
                </Button>
                <Button variant="outline" disabled>
                  قريباً على Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <GraduationCap className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ابدأ رحلة التعلم اليوم
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم إلى أكثر من 1.3 مليون متعلم يستخدمون سطر لتطوير مسيرتهم التقنية. التسجيل مجاني تماماً.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">
              إنشاء حساب مجاني
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
