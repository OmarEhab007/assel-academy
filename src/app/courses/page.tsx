"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Search,
  Star,
  Clock,
  Users,
  BookOpen,
  Filter,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Award,
  Play,
} from "lucide-react";
import { onlineCourses } from "@/data/courses";

// Legacy courses data for IDs 101-112 (keeping for backwards compatibility)
const legacyCourses = [
  {
    id: 101,
    title: "أساسيات البرمجة بلغة Python",
    subtitle: "تعلم البرمجة من الصفر",
    instructor: "م. سارة الأحمدي",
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
    certificate: true,
    isBestseller: true,
    language: "العربية",
  },
  {
    id: 102,
    title: "تطوير تطبيقات الويب بـ React",
    subtitle: "بناء واجهات مستخدم تفاعلية",
    instructor: "م. خالد العمري",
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
    certificate: true,
    isFeatured: true,
    language: "العربية",
  },
  {
    id: 103,
    title: "الذكاء الاصطناعي والتعلم الآلي",
    subtitle: "من النظرية إلى التطبيق",
    instructor: "د. محمد الشمري",
    category: "ذكاء اصطناعي",
    level: "متقدم",
    duration: "50 ساعة",
    lessons: 95,
    rating: 4.7,
    reviewsCount: 650,
    studentsEnrolled: 3800,
    price: 399,
    originalPrice: 799,
    thumbnail: "🤖",
    certificate: true,
    isBestseller: true,
    language: "العربية",
  },
  {
    id: 104,
    title: "أمن المعلومات والاختراق الأخلاقي",
    subtitle: "كن خبير أمن سيبراني",
    instructor: "م. فهد القحطاني",
    category: "أمن سيبراني",
    level: "متوسط",
    duration: "40 ساعة",
    lessons: 82,
    rating: 4.8,
    reviewsCount: 720,
    studentsEnrolled: 4100,
    price: 349,
    originalPrice: 699,
    thumbnail: "🔐",
    certificate: true,
    language: "العربية",
  },
  {
    id: 105,
    title: "تحليل البيانات باستخدام Excel و Power BI",
    subtitle: "من البيانات إلى القرارات",
    instructor: "أ. نورة الدوسري",
    category: "تحليل بيانات",
    level: "مبتدئ",
    duration: "25 ساعة",
    lessons: 55,
    rating: 4.6,
    reviewsCount: 980,
    studentsEnrolled: 6200,
    price: 149,
    originalPrice: 349,
    thumbnail: "📊",
    certificate: true,
    language: "العربية",
  },
  {
    id: 106,
    title: "تطوير تطبيقات iOS بـ Swift",
    subtitle: "صمم تطبيقات آيفون احترافية",
    instructor: "م. عبدالله الحربي",
    category: "تطوير موبايل",
    level: "متوسط",
    duration: "45 ساعة",
    lessons: 88,
    rating: 4.9,
    reviewsCount: 520,
    studentsEnrolled: 2900,
    price: 299,
    originalPrice: 599,
    thumbnail: "📱",
    certificate: true,
    isFeatured: true,
    language: "العربية",
  },
  {
    id: 107,
    title: "الحوسبة السحابية مع AWS",
    subtitle: "احترف خدمات أمازون السحابية",
    instructor: "م. طارق الزهراني",
    category: "حوسبة سحابية",
    level: "متقدم",
    duration: "55 ساعة",
    lessons: 102,
    rating: 4.7,
    reviewsCount: 430,
    studentsEnrolled: 2400,
    price: 449,
    originalPrice: 899,
    thumbnail: "☁️",
    certificate: true,
    language: "العربية",
  },
  {
    id: 108,
    title: "تصميم واجهات المستخدم UI/UX",
    subtitle: "صمم تجارب مستخدم استثنائية",
    instructor: "أ. ريم العتيبي",
    category: "تصميم",
    level: "مبتدئ",
    duration: "30 ساعة",
    lessons: 65,
    rating: 4.8,
    reviewsCount: 850,
    studentsEnrolled: 4800,
    price: 199,
    originalPrice: 449,
    thumbnail: "🎨",
    certificate: true,
    isBestseller: true,
    language: "العربية",
  },
  {
    id: 109,
    title: "DevOps وأتمتة العمليات",
    subtitle: "من التطوير إلى النشر المستمر",
    instructor: "م. سلطان المالكي",
    category: "DevOps",
    level: "متقدم",
    duration: "48 ساعة",
    lessons: 92,
    rating: 4.6,
    reviewsCount: 380,
    studentsEnrolled: 1900,
    price: 399,
    originalPrice: 799,
    thumbnail: "🔄",
    certificate: true,
    language: "العربية",
  },
  {
    id: 110,
    title: "قواعد البيانات SQL و NoSQL",
    subtitle: "إدارة وتصميم قواعد البيانات",
    instructor: "د. أحمد الغامدي",
    category: "قواعد بيانات",
    level: "متوسط",
    duration: "35 ساعة",
    lessons: 70,
    rating: 4.7,
    reviewsCount: 620,
    studentsEnrolled: 3500,
    price: 249,
    originalPrice: 499,
    thumbnail: "🗄️",
    certificate: true,
    language: "العربية",
  },
  {
    id: 111,
    title: "تطوير الألعاب بـ Unity",
    subtitle: "ابدأ رحلتك في صناعة الألعاب",
    instructor: "م. يوسف الشهري",
    category: "تطوير ألعاب",
    level: "متوسط",
    duration: "60 ساعة",
    lessons: 120,
    rating: 4.8,
    reviewsCount: 480,
    studentsEnrolled: 2700,
    price: 349,
    originalPrice: 699,
    thumbnail: "🎮",
    certificate: true,
    isFeatured: true,
    language: "العربية",
  },
  {
    id: 112,
    title: "البلوكتشين والعملات الرقمية",
    subtitle: "فهم تقنيات المستقبل المالي",
    instructor: "د. منصور العنزي",
    category: "بلوكتشين",
    level: "متوسط",
    duration: "28 ساعة",
    lessons: 58,
    rating: 4.5,
    reviewsCount: 340,
    studentsEnrolled: 2100,
    price: 279,
    originalPrice: 549,
    thumbnail: "⛓️",
    certificate: true,
    language: "العربية",
  },
];

// Combine legacy courses with new courses from data file
const allDisplayCourses = [
  ...legacyCourses.map(course => ({
    ...course,
    type: "course" as const,
    category: course.category,
    level: course.level,
    duration: course.duration,
    totalHours: parseInt(course.duration),
    language: course.language,
  })),
  ...onlineCourses.map(course => ({
    id: course.id,
    title: course.title,
    subtitle: course.subtitle,
    instructor: course.instructor.name,
    category: course.category,
    level: course.level,
    duration: `${course.totalHours} ساعة`,
    lessons: course.curriculum.reduce((acc, mod) => acc + mod.lessons, 0),
    rating: course.rating,
    reviewsCount: course.reviewsCount,
    studentsEnrolled: course.studentsEnrolled,
    price: course.price,
    originalPrice: course.originalPrice,
    thumbnail: course.thumbnail,
    certificate: course.certificate,
    isBestseller: course.isBestseller,
    isFeatured: course.isFeatured,
    language: course.language,
    type: course.type,
    totalHours: course.totalHours,
  }))
];

// Extract unique categories from all courses
const categorySet = new Set(allDisplayCourses.map(c => c.category));
const categories = ["الكل", ...Array.from(categorySet)];

const levels = ["الكل", "مبتدئ", "متوسط", "متقدم"];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [selectedLevel, setSelectedLevel] = useState("الكل");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const coursesPerPage = 9;

  const filteredCourses = useMemo(() => {
    return allDisplayCourses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "الكل" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "الكل" || course.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchQuery, selectedCategory, selectedLevel]);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * coursesPerPage,
    currentPage * coursesPerPage
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-white/20 text-white mb-4">
              +{allDisplayCourses.length} دورة متاحة
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              الدورات التدريبية
            </h1>
            <p className="text-xl text-white/80 mb-8">
              تعلم من أفضل المدربين واحصل على شهادات معتمدة في مجالات التقنية المختلفة
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث عن دورة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 py-6 text-lg rounded-xl bg-white text-gray-900"
              />
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-10">
              <div className="text-center">
                <div className="text-3xl font-bold">+50,000</div>
                <div className="text-white/70">متعلم نشط</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">+{allDisplayCourses.length}</div>
                <div className="text-white/70">دورة تدريبية</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">+500</div>
                <div className="text-white/70">ساعة محتوى</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">4.8</div>
                <div className="text-white/70">تقييم المتعلمين</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filters Bar */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter className="w-4 h-4 ml-2" />
                  الفلاتر
                </Button>

                {/* Category Filter */}
                <div className="hidden lg:flex items-center gap-2 flex-wrap">
                  {categories.slice(0, 6).map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        setSelectedCategory(category);
                        setCurrentPage(1);
                      }}
                    >
                      {category}
                    </Button>
                  ))}
                </div>

                {/* Level Filter */}
                <select
                  value={selectedLevel}
                  onChange={(e) => {
                    setSelectedLevel(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level === "الكل" ? "جميع المستويات" : level}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {filteredCourses.length} دورة
                </span>
                <div className="flex border rounded-lg overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Mobile Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t lg:hidden">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        setSelectedCategory(category);
                        setCurrentPage(1);
                      }}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Courses Grid/List */}
          <div
            className={
              viewMode === "grid"
                ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {paginatedCourses.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <Card
                  className={`hover:shadow-lg transition-all duration-300 overflow-hidden ${
                    viewMode === "list" ? "flex flex-row" : ""
                  }`}
                >
                  {/* Thumbnail */}
                  <div
                    className={`bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center ${
                      viewMode === "list" ? "w-48 h-full" : "h-40"
                    }`}
                  >
                    <span className="text-6xl">{course.thumbnail}</span>
                  </div>

                  <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="secondary">{course.category}</Badge>
                      <Badge variant="outline">{course.level}</Badge>
                      {course.isBestseller && (
                        <Badge className="bg-amber-500">الأكثر مبيعاً</Badge>
                      )}
                      {course.isFeatured && (
                        <Badge className="bg-purple-600">مميز</Badge>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-lg mb-1 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {course.subtitle}
                    </p>

                    {/* Instructor */}
                    <p className="text-sm text-muted-foreground mb-3">
                      {course.instructor}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-amber-600">
                          {course.rating}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({course.reviewsCount.toLocaleString()} تقييم)
                      </span>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Play className="w-4 h-4" />
                        {course.lessons} درس
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {course.studentsEnrolled.toLocaleString()}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-2">
                        {course.price === 0 ? (
                          <span className="text-xl font-bold text-green-600">
                            مجاني
                          </span>
                        ) : (
                          <>
                            <span className="text-xl font-bold text-primary">
                              {course.price} ر.س
                            </span>
                            {course.originalPrice && (
                              <span className="text-sm text-muted-foreground line-through">
                                {course.originalPrice} ر.س
                              </span>
                            )}
                          </>
                        )}
                      </div>
                      {course.certificate && (
                        <div className="flex items-center gap-1 text-sm text-green-600">
                          <Award className="w-4 h-4" />
                          شهادة
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {paginatedCourses.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-bold mb-2">لا توجد دورات</h3>
              <p className="text-muted-foreground mb-4">
                جرب تغيير معايير البحث أو الفلترة
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("الكل");
                  setSelectedLevel("الكل");
                }}
              >
                إعادة تعيين الفلاتر
              </Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <ChevronRight className="w-4 h-4" />
                السابق
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                التالي
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            لم تجد ما تبحث عنه؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            تصفح معسكراتنا التدريبية المكثفة للحصول على تجربة تعليمية شاملة مع شهادات معتمدة
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/bootcamps">
              تصفح المعسكرات
              <ChevronLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
