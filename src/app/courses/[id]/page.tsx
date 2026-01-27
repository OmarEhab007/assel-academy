"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Star,
  Users,
  BookOpen,
  Award,
  Play,
  Globe,
  CheckCircle,
  PlayCircle,
  Download,
  Infinity,
  Monitor,
  Share2,
  Heart,
} from "lucide-react";
import { getCourseById, Course } from "@/data/courses";

// Type definition for course data
interface LegacyCourse {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  instructor: {
    name: string;
    title: string;
    bio: string;
    rating: number;
    students: number;
    courses: number;
  };
  category: string;
  level: string;
  duration: string;
  lessons: number;
  rating: number;
  reviewsCount: number;
  studentsEnrolled: number;
  price: number;
  originalPrice: number;
  thumbnail: string;
  language: string;
  lastUpdated: string;
  certificate: boolean;
  learningObjectives: string[];
  curriculum: {
    title: string;
    lessons: { title: string; duration: string; isPreview?: boolean }[];
  }[];
  includes: string[];
  requirements: string[];
  reviews: {
    name: string;
    rating: number;
    date: string;
    comment: string;
  }[];
}

// Legacy course data for IDs 101-102
const legacyCoursesData: Record<number, LegacyCourse> = {
  101: {
    id: 101,
    title: "أساسيات البرمجة بلغة Python",
    subtitle: "تعلم البرمجة من الصفر حتى الاحتراف",
    description: "دورة شاملة لتعلم لغة Python من الصفر. ستتعلم أساسيات البرمجة، هياكل البيانات، البرمجة كائنية التوجه، والتعامل مع الملفات وقواعد البيانات. مناسبة للمبتدئين تماماً.",
    instructor: {
      name: "م. سارة الأحمدي",
      title: "مهندسة برمجيات في Google",
      bio: "مهندسة برمجيات بخبرة 8 سنوات في Python وتطوير الويب. عملت في شركات عالمية وقدمت دورات لأكثر من 10,000 طالب.",
      rating: 4.9,
      students: 12500,
      courses: 8,
    },
    category: "برمجة",
    level: "مبتدئ",
    duration: "20 ساعة",
    lessons: 45,
    rating: 4.8,
    reviewsCount: 1250,
    studentsEnrolled: 8500,
    price: 0,
    originalPrice: 299,
    thumbnail: "🐍",
    language: "العربية",
    lastUpdated: "يناير 2026",
    certificate: true,
    learningObjectives: [
      "فهم أساسيات البرمجة والتفكير المنطقي",
      "كتابة برامج Python من الصفر",
      "التعامل مع هياكل البيانات المختلفة",
      "البرمجة كائنية التوجه (OOP)",
      "قراءة وكتابة الملفات",
      "التعامل مع قواعد البيانات SQLite",
      "بناء مشاريع عملية متكاملة",
      "استخدام المكتبات الشائعة",
    ],
    curriculum: [
      {
        title: "مقدمة في البرمجة",
        lessons: [
          { title: "ما هي البرمجة؟", duration: "10:25", isPreview: true },
          { title: "تثبيت Python وإعداد البيئة", duration: "15:30", isPreview: true },
          { title: "أول برنامج لك", duration: "12:45" },
          { title: "المتغيرات وأنواع البيانات", duration: "18:20" },
        ],
      },
      {
        title: "التحكم في التدفق",
        lessons: [
          { title: "الجمل الشرطية if/else", duration: "20:15" },
          { title: "الحلقات التكرارية for", duration: "22:30" },
          { title: "الحلقات التكرارية while", duration: "18:45" },
          { title: "تمارين عملية", duration: "25:00" },
        ],
      },
      {
        title: "الدوال Functions",
        lessons: [
          { title: "مفهوم الدوال", duration: "15:20" },
          { title: "المعاملات والقيم المرجعة", duration: "20:10" },
          { title: "الدوال المدمجة", duration: "18:30" },
          { title: "Lambda Functions", duration: "12:45" },
        ],
      },
      {
        title: "هياكل البيانات",
        lessons: [
          { title: "القوائم Lists", duration: "25:00" },
          { title: "المجموعات Sets", duration: "18:30" },
          { title: "القواميس Dictionaries", duration: "22:15" },
          { title: "Tuples", duration: "15:45" },
        ],
      },
      {
        title: "البرمجة كائنية التوجه",
        lessons: [
          { title: "مفهوم OOP", duration: "20:30" },
          { title: "الكلاسات والكائنات", duration: "25:15" },
          { title: "الوراثة Inheritance", duration: "22:45" },
          { title: "Polymorphism", duration: "18:20" },
        ],
      },
      {
        title: "التعامل مع الملفات",
        lessons: [
          { title: "قراءة الملفات", duration: "15:30" },
          { title: "كتابة الملفات", duration: "12:45" },
          { title: "ملفات JSON", duration: "18:20" },
          { title: "ملفات CSV", duration: "16:10" },
        ],
      },
      {
        title: "المشاريع التطبيقية",
        lessons: [
          { title: "مشروع: قائمة المهام", duration: "45:00" },
          { title: "مشروع: نظام إدارة الطلاب", duration: "55:00" },
          { title: "مشروع: تحليل البيانات", duration: "40:30" },
        ],
      },
    ],
    includes: [
      "20 ساعة فيديو عند الطلب",
      "45 درس تفاعلي",
      "25 تمرين عملي",
      "5 مشاريع تطبيقية",
      "وصول مدى الحياة",
      "شهادة إتمام معتمدة",
      "ملفات المشاريع قابلة للتحميل",
      "دعم فني مستمر",
    ],
    requirements: [
      "لا تحتاج أي خبرة سابقة في البرمجة",
      "جهاز كمبيوتر (Windows أو Mac أو Linux)",
      "اتصال بالإنترنت",
      "رغبة في التعلم والممارسة",
    ],
    reviews: [
      {
        name: "أحمد محمد",
        rating: 5,
        date: "منذ أسبوع",
        comment: "دورة رائعة جداً! شرح واضح ومبسط، والتمارين العملية ساعدتني كثيراً في فهم المفاهيم.",
      },
      {
        name: "نورة العتيبي",
        rating: 5,
        date: "منذ أسبوعين",
        comment: "أفضل دورة Python بالعربي. المدربة متمكنة والمحتوى شامل ومنظم.",
      },
      {
        name: "خالد السعيد",
        rating: 4,
        date: "منذ شهر",
        comment: "دورة ممتازة للمبتدئين. أتمنى لو كان هناك المزيد من المشاريع المتقدمة.",
      },
      {
        name: "ريم الدوسري",
        rating: 5,
        date: "منذ شهر",
        comment: "بدأت من الصفر والآن أستطيع كتابة برامج بنفسي. شكراً جزيلاً!",
      },
      {
        name: "فهد القحطاني",
        rating: 5,
        date: "منذ شهرين",
        comment: "محتوى غني وشرح متميز. أنصح بها بشدة لكل من يريد تعلم البرمجة.",
      },
    ],
  },
  102: {
    id: 102,
    title: "تطوير تطبيقات الويب بـ React",
    subtitle: "بناء واجهات مستخدم تفاعلية احترافية",
    description: "تعلم React.js من الأساسيات إلى المستوى المتقدم. ستتعلم بناء تطبيقات ويب حديثة وتفاعلية باستخدام أحدث تقنيات تطوير الواجهات الأمامية.",
    instructor: {
      name: "م. خالد العمري",
      title: "مطور واجهات أمامية في Meta",
      bio: "مطور Frontend بخبرة 10 سنوات، متخصص في React وNext.js. ساهم في مشاريع مفتوحة المصدر ودرب أكثر من 5000 مطور.",
      rating: 4.9,
      students: 8200,
      courses: 5,
    },
    category: "تطوير الويب",
    level: "متوسط",
    duration: "35 ساعة",
    lessons: 78,
    rating: 4.9,
    reviewsCount: 890,
    studentsEnrolled: 5200,
    price: 199,
    originalPrice: 499,
    thumbnail: "⚛️",
    language: "العربية",
    lastUpdated: "يناير 2026",
    certificate: true,
    learningObjectives: [
      "فهم أساسيات React والـ Components",
      "إدارة الحالة باستخدام useState و useReducer",
      "التعامل مع الـ Side Effects باستخدام useEffect",
      "بناء Custom Hooks",
      "استخدام Context API لإدارة الحالة العامة",
      "التعامل مع React Router",
      "تحسين الأداء والـ Optimization",
      "بناء تطبيقات كاملة مع API",
    ],
    curriculum: [
      {
        title: "مقدمة في React",
        lessons: [
          { title: "ما هو React؟", duration: "12:30", isPreview: true },
          { title: "إعداد بيئة التطوير", duration: "18:45", isPreview: true },
          { title: "JSX والتركيب", duration: "22:15" },
          { title: "أول Component", duration: "15:30" },
        ],
      },
      {
        title: "Components والـ Props",
        lessons: [
          { title: "Functional Components", duration: "20:00" },
          { title: "Props وتمرير البيانات", duration: "25:30" },
          { title: "Children Props", duration: "18:20" },
          { title: "Prop Types", duration: "15:45" },
        ],
      },
      {
        title: "إدارة الحالة State",
        lessons: [
          { title: "useState Hook", duration: "25:15" },
          { title: "التعامل مع الأحداث", duration: "22:30" },
          { title: "Forms والـ Controlled Components", duration: "28:45" },
          { title: "useReducer للحالات المعقدة", duration: "30:00" },
        ],
      },
      {
        title: "Side Effects",
        lessons: [
          { title: "useEffect Hook", duration: "28:30" },
          { title: "Cleanup Functions", duration: "20:15" },
          { title: "جلب البيانات من API", duration: "35:00" },
          { title: "Custom Hooks", duration: "25:45" },
        ],
      },
      {
        title: "التوجيه Routing",
        lessons: [
          { title: "React Router الأساسيات", duration: "22:30" },
          { title: "Dynamic Routes", duration: "25:15" },
          { title: "Protected Routes", duration: "28:00" },
          { title: "Navigation والـ Links", duration: "18:45" },
        ],
      },
      {
        title: "إدارة الحالة المتقدمة",
        lessons: [
          { title: "Context API", duration: "30:00" },
          { title: "Redux Toolkit", duration: "45:30" },
          { title: "Zustand", duration: "25:15" },
          { title: "متى تستخدم كل أداة", duration: "20:00" },
        ],
      },
      {
        title: "المشاريع التطبيقية",
        lessons: [
          { title: "مشروع: تطبيق المهام", duration: "60:00" },
          { title: "مشروع: متجر إلكتروني", duration: "90:00" },
          { title: "مشروع: لوحة تحكم", duration: "75:00" },
        ],
      },
    ],
    includes: [
      "35 ساعة فيديو عند الطلب",
      "78 درس تفاعلي",
      "40 تمرين عملي",
      "3 مشاريع تطبيقية كاملة",
      "وصول مدى الحياة",
      "شهادة إتمام معتمدة",
      "كود المشاريع كاملاً",
      "مجتمع خاص للمتعلمين",
    ],
    requirements: [
      "معرفة أساسية بـ HTML و CSS",
      "معرفة بأساسيات JavaScript",
      "جهاز كمبيوتر مع محرر نصوص",
      "معرفة بسيطة بالتعامل مع Terminal",
    ],
    reviews: [
      {
        name: "سلطان المالكي",
        rating: 5,
        date: "منذ 3 أيام",
        comment: "دورة استثنائية! المشاريع العملية ساعدتني في فهم React بشكل عميق.",
      },
      {
        name: "هند الشمري",
        rating: 5,
        date: "منذ أسبوع",
        comment: "من أفضل الدورات التي درستها. المدرب يشرح بطريقة سهلة ومفهومة.",
      },
      {
        name: "عبدالرحمن الحربي",
        rating: 4,
        date: "منذ أسبوعين",
        comment: "محتوى ممتاز وشامل. أتمنى إضافة قسم عن Next.js.",
      },
    ],
  },
};

// Default course for IDs not in data
const defaultCourse = legacyCoursesData[101];

// Helper to convert new course data format to legacy format
const convertToLegacyFormat = (course: Course | undefined): LegacyCourse | null => {
  if (!course) return null;

  return {
    id: course.id,
    title: course.title,
    subtitle: course.subtitle,
    description: course.description,
    instructor: {
      name: course.instructor.name,
      title: course.instructor.title,
      bio: course.instructor.bio,
      rating: course.instructor.rating,
      students: course.instructor.students,
      courses: 5, // Default value
    },
    category: course.category,
    level: course.level,
    duration: `${course.totalHours} ساعة`,
    lessons: course.curriculum.reduce((acc: number, mod) => acc + mod.lessons, 0),
    rating: course.rating,
    reviewsCount: course.reviewsCount,
    studentsEnrolled: course.studentsEnrolled,
    price: course.price,
    originalPrice: course.originalPrice || course.price,
    thumbnail: course.thumbnail || "📚",
    language: course.language,
    lastUpdated: course.lastUpdated,
    certificate: course.certificate,
    learningObjectives: course.learningObjectives,
    curriculum: course.curriculum.map((mod) => ({
      title: mod.title,
      lessons: mod.topics.map((topic: string, idx: number) => ({
        title: topic,
        duration: "15:00",
        isPreview: idx === 0,
      })),
    })),
    includes: course.includes,
    requirements: course.requirements,
    reviews: course.reviews.map((review) => ({
      name: review.studentName,
      rating: review.rating,
      date: review.date,
      comment: review.comment,
    })),
  };
};

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = parseInt(params.id as string);

  // Try to get from new data source first, then fall back to legacy
  const newCourse = getCourseById(courseId);
  const convertedCourse = newCourse ? convertToLegacyFormat(newCourse) : null;
  const course = convertedCourse || legacyCoursesData[courseId] || defaultCourse;

  const totalLessons = course.curriculum.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">{course.category}</Badge>
                <Badge variant="outline" className="border-white/30 text-white">
                  {course.level}
                </Badge>
                <Badge className="bg-green-600">الأكثر مبيعاً</Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {course.title}
              </h1>
              <p className="text-xl text-white/80 mb-4">{course.subtitle}</p>
              <p className="text-white/70 mb-6">{course.description}</p>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-amber-400">{course.rating}</span>
                  <span className="text-white/60">
                    ({course.reviewsCount.toLocaleString()} تقييم)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-white/60">
                  <Users className="w-4 h-4" />
                  {course.studentsEnrolled.toLocaleString()} طالب
                </div>
                <div className="flex items-center gap-1 text-white/60">
                  <Globe className="w-4 h-4" />
                  {course.language}
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-lg font-bold">
                  {course.instructor.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{course.instructor.name}</p>
                  <p className="text-sm text-white/60">{course.instructor.title}</p>
                </div>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 mt-6 text-sm text-white/60">
                <span>آخر تحديث: {course.lastUpdated}</span>
              </div>
            </div>

            {/* Purchase Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  {/* Preview */}
                  <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl h-48 flex items-center justify-center mb-6 relative">
                    <span className="text-8xl">{course.thumbnail}</span>
                    <Button
                      size="icon"
                      className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 hover:bg-white text-purple-600"
                    >
                      <PlayCircle className="w-8 h-8" />
                    </Button>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-4">
                    {course.price === 0 ? (
                      <span className="text-3xl font-bold text-green-600">مجاني</span>
                    ) : (
                      <>
                        <span className="text-3xl font-bold">{course.price} ر.س</span>
                        <span className="text-lg text-muted-foreground line-through">
                          {course.originalPrice} ر.س
                        </span>
                        <Badge className="bg-red-500">
                          خصم {Math.round((1 - course.price / course.originalPrice) * 100)}%
                        </Badge>
                      </>
                    )}
                  </div>

                  {/* CTA Buttons */}
                  <Button className="w-full mb-3" size="lg">
                    {course.price === 0 ? "ابدأ التعلم مجاناً" : "اشترك الآن"}
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Heart className="w-4 h-4 ml-2" />
                      حفظ
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Share2 className="w-4 h-4 ml-2" />
                      مشاركة
                    </Button>
                  </div>

                  {/* Includes */}
                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-bold mb-4">تتضمن هذه الدورة:</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-center gap-2">
                        <Play className="w-4 h-4 text-primary" />
                        {course.duration} فيديو
                      </li>
                      <li className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                        {totalLessons} درس
                      </li>
                      <li className="flex items-center gap-2">
                        <Download className="w-4 h-4 text-primary" />
                        ملفات قابلة للتحميل
                      </li>
                      <li className="flex items-center gap-2">
                        <Infinity className="w-4 h-4 text-primary" />
                        وصول مدى الحياة
                      </li>
                      <li className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-primary" />
                        شاهد على أي جهاز
                      </li>
                      {course.certificate && (
                        <li className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-primary" />
                          شهادة إتمام
                        </li>
                      )}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Learning Objectives */}
              <Card>
                <CardHeader>
                  <CardTitle>ماذا ستتعلم</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {course.learningObjectives.map((objective, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{objective}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Curriculum */}
              <Card>
                <CardHeader>
                  <CardTitle>محتوى الدورة</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {course.curriculum.length} أقسام • {totalLessons} درس • {course.duration}
                  </p>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {course.curriculum.map((section, sectionIndex) => (
                      <AccordionItem key={sectionIndex} value={`section-${sectionIndex}`}>
                        <AccordionTrigger className="text-right">
                          <div className="flex items-center justify-between w-full pl-4">
                            <span className="font-medium">{section.title}</span>
                            <span className="text-sm text-muted-foreground">
                              {section.lessons.length} دروس
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2">
                            {section.lessons.map((lesson, lessonIndex) => (
                              <li
                                key={lessonIndex}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50"
                              >
                                <div className="flex items-center gap-3">
                                  <PlayCircle className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-sm">{lesson.title}</span>
                                  {lesson.isPreview && (
                                    <Badge variant="outline" className="text-xs">
                                      معاينة مجانية
                                    </Badge>
                                  )}
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {lesson.duration}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>المتطلبات</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {course.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5" />
                        <span className="text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Instructor */}
              <Card>
                <CardHeader>
                  <CardTitle>المدرب</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                      {course.instructor.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold">{course.instructor.name}</h3>
                      <p className="text-muted-foreground mb-3">
                        {course.instructor.title}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-400" />
                          <span>{course.instructor.rating} تقييم</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{course.instructor.students.toLocaleString()} طالب</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.instructor.courses} دورات</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {course.instructor.bio}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    التقييمات
                    <Badge variant="secondary">
                      {course.reviewsCount.toLocaleString()} تقييم
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {course.reviews.map((review, index) => (
                      <div key={index} className="pb-6 border-b last:border-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold">
                            {review.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-medium">{review.name}</span>
                              <span className="text-sm text-muted-foreground">
                                {review.date}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 mb-2">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Hidden on mobile, shown in hero on desktop */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">هل أنت مستعد للبدء؟</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم لأكثر من {course.studentsEnrolled.toLocaleString()} طالب وابدأ رحلة التعلم الآن
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary">
              {course.price === 0 ? "ابدأ مجاناً" : `اشترك الآن - ${course.price} ر.س`}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/courses">تصفح المزيد من الدورات</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
