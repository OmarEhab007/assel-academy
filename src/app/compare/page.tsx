"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  X,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Clock,
  Users,
  Star,
  BookOpen,
  Award,
  Video,
  FileText,
  Download,
  MessageSquare,
  Plus,
} from "lucide-react";

// Mock courses data for comparison
const availableCourses = [
  {
    id: 1,
    title: "تطوير تطبيقات الويب الحديثة باستخدام React",
    subtitle: "من المبتدئ إلى الاحتراف",
    instructor: "أحمد المحمد",
    instructorTitle: "مهندس برمجيات سابق في Google",
    price: 450,
    originalPrice: 600,
    rating: 4.8,
    reviewsCount: 1240,
    studentsEnrolled: 8540,
    duration: "8 أسابيع",
    lessonsCount: 42,
    hours: 35,
    level: "متوسط",
    language: "العربية",
    certificate: true,
    features: {
      videoLessons: true,
      downloadableResources: true,
      assignments: true,
      projects: 3,
      quizzes: 12,
      mentorSupport: true,
      communityAccess: true,
      lifetimeAccess: true,
      mobileAccess: true,
      offlineAccess: false,
    },
    topics: ["React Basics", "State Management", "Redux", "Next.js", "TypeScript", "Testing", "Deployment"],
    tags: ["React", "JavaScript", "Frontend", "Web Development"],
    isBestseller: true,
    image: "⚛️",
  },
  {
    id: 2,
    title: "معسكر تطوير الويب الشامل",
    subtitle: "دبلومة احترافية متكاملة",
    instructor: "خالد العمري",
    instructorTitle: "CTO في شركة تقنية ناشئة",
    price: 1200,
    originalPrice: 1500,
    rating: 4.9,
    reviewsCount: 890,
    studentsEnrolled: 3200,
    duration: "16 أسبوع",
    lessonsCount: 80,
    hours: 65,
    level: "متقدم",
    language: "العربية",
    certificate: true,
    features: {
      videoLessons: true,
      downloadableResources: true,
      assignments: true,
      projects: 6,
      quizzes: 24,
      mentorSupport: true,
      communityAccess: true,
      lifetimeAccess: true,
      mobileAccess: true,
      offlineAccess: true,
    },
    topics: ["HTML/CSS", "JavaScript", "React", "Node.js", "Database", "DevOps", "Security"],
    tags: ["Full Stack", "Web Development", "JavaScript", "Backend"],
    isFeatured: true,
    image: "💻",
  },
  {
    id: 3,
    title: "دورة JavaScript المتقدمة",
    subtitle: "فهم عميق للغة",
    instructor: "منى الحربي",
    instructorTitle: "خبيرة في JavaScript",
    price: 380,
    originalPrice: 450,
    rating: 4.7,
    reviewsCount: 2100,
    studentsEnrolled: 12400,
    duration: "6 أسابيع",
    lessonsCount: 36,
    hours: 28,
    level: "متوسط",
    language: "العربية",
    certificate: true,
    features: {
      videoLessons: true,
      downloadableResources: true,
      assignments: true,
      projects: 2,
      quizzes: 8,
      mentorSupport: false,
      communityAccess: true,
      lifetimeAccess: true,
      mobileAccess: true,
      offlineAccess: false,
    },
    topics: ["ES6+", "Async Programming", "DOM", "API", "Performance", "Best Practices"],
    tags: ["JavaScript", "Programming", "Web Development"],
    isBestseller: false,
    image: "⚡",
  },
  {
    id: 4,
    title: "تصميم واجهات المستخدم UI/UX",
    subtitle: "فن تصميم تجارب مستخدم استثنائية",
    instructor: "فاطمة السعيد",
    instructorTitle: "مصممة منتجات في Airbnb",
    price: 380,
    originalPrice: 450,
    rating: 4.7,
    reviewsCount: 2100,
    studentsEnrolled: 12400,
    duration: "6 أسابيع",
    lessonsCount: 48,
    hours: 40,
    level: "مبتدئ",
    language: "العربية",
    certificate: true,
    features: {
      videoLessons: true,
      downloadableResources: true,
      assignments: true,
      projects: 5,
      quizzes: 10,
      mentorSupport: true,
      communityAccess: true,
      lifetimeAccess: true,
      mobileAccess: true,
      offlineAccess: false,
    },
    topics: ["Design Principles", "User Research", "Wireframing", "Prototyping", "Figma"],
    tags: ["UI/UX", "Design", "Figma"],
    isBestseller: true,
    image: "🎨",
  },
];

export default function ComparePage() {
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const selectedCoursesData = useMemo(() => {
    return availableCourses.filter((c) => selectedCourses.includes(c.id));
  }, [selectedCourses]);

  const availableForCompare = useMemo(() => {
    return availableCourses.filter((c) => !selectedCourses.includes(c.id));
  }, [selectedCourses]);

  const handleAddCourse = (id: number) => {
    if (selectedCourses.length < 3) {
      setSelectedCourses([...selectedCourses, id]);
    }
  };

  const handleRemoveCourse = (id: number) => {
    setSelectedCourses(selectedCourses.filter((c) => c !== id));
  };

  const FeatureCheck = ({ value }: { value: boolean }) => (
    <div className="flex justify-center">
      {value ? (
        <CheckCircle2 className="w-6 h-6 text-green-600" />
      ) : (
        <XCircle className="w-6 h-6 text-gray-300" />
      )}
    </div>
  );

  const ComparisonRow = ({
    label,
    icon: Icon,
    values,
    isPrice = false,
  }: {
    label: string;
    icon?: React.ElementType;
    values: any[];
    isPrice?: boolean;
  }) => (
    <div className={`grid grid-cols-${selectedCourses.length + 1} gap-4 py-4 border-b last:border-0`}>
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        {Icon && <Icon className="w-4 h-4" />}
        {label}
      </div>
      {values.map((value, index) => (
        <div key={index} className="text-sm text-right">
          {isPrice ? (
            <div>
              <div className="font-bold text-lg">{value} ريال</div>
            </div>
          ) : (
            <div>{value || "-"}</div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">مقارنة الدورات</h1>
            <p className="text-blue-100 text-lg">
              قارن حتى 3 دورات للعثور على الأنسب لك
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Add Courses */}
          {selectedCourses.length === 0 && (
            <Card className="p-12 text-center mb-8">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">ابدأ المقارنة</h3>
                <p className="text-muted-foreground mb-6">
                  اختر دورات للمقارنة. يمكنك مقارنة حتى 3 دورات في وقت واحد.
                </p>
              </div>
            </Card>
          )}

          {/* Available Courses to Add */}
          {selectedCourses.length < 3 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-4">
                أضف دورات للمقارنة ({selectedCourses.length}/3)
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableForCompare.slice(0, 6).map((course) => (
                  <Card
                    key={course.id}
                    className="hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <CardContent className="p-4">
                      <div className="text-3xl mb-3">{course.image}</div>
                      <h4 className="font-semibold text-sm line-clamp-2 mb-2">
                        {course.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-primary">{course.price} ريال</div>
                        <Button
                          size="sm"
                          onClick={() => handleAddCourse(course.id)}
                          disabled={selectedCourses.length >= 3}
                        >
                          <Plus className="w-4 h-4 ml-1" />
                          إضافة
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Comparison Table */}
          {selectedCourses.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              {/* Header - Course Cards */}
              <div
                className={`grid grid-cols-${selectedCourses.length + 1} gap-4 p-6 bg-gray-50 border-b`}
              >
                <div></div>
                {selectedCoursesData.map((course, index) => (
                  <div key={course.id} className="relative">
                    <button
                      onClick={() => handleRemoveCourse(course.id)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="text-4xl mb-3">{course.image}</div>
                    <h3 className="font-bold text-lg mb-1 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {course.subtitle}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{course.rating}</span>
                        <span className="text-sm text-muted-foreground">
                          ({course.reviewsCount})
                        </span>
                      </div>
                    </div>
                    <div className="mb-3">
                      {course.price === 0 ? (
                        <div className="text-2xl font-bold text-green-600">مجاني</div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="text-2xl font-bold">{course.price} ريال</div>
                          {course.originalPrice > course.price && (
                            <div className="text-sm text-muted-foreground line-through">
                              {course.originalPrice} ريال
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <Button className="w-full" asChild>
                      <Link href={`/courses/${course.id}`}>
                        عرض التفاصيل
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>

              {/* Comparison Rows */}
              <div className="divide-y">
                <ComparisonRow
                  label="المستوى"
                  icon={TrendingUp}
                  values={selectedCoursesData.map((c) => c.level)}
                />
                <ComparisonRow
                  label="المدة"
                  icon={Clock}
                  values={selectedCoursesData.map((c) => c.duration)}
                />
                <ComparisonRow
                  label="عدد الدروس"
                  icon={Video}
                  values={selectedCoursesData.map((c) => c.lessonsCount + " درس")}
                />
                <ComparisonRow
                  label="عدد الساعات"
                  icon={Clock}
                  values={selectedCoursesData.map((c) => c.hours + " ساعة")}
                />
                <ComparisonRow
                  label="عدد المتعلمين"
                  icon={Users}
                  values={selectedCoursesData.map((c) => c.studentsEnrolled.toLocaleString())}
                />
                <ComparisonRow
                  label="اللغة"
                  values={selectedCoursesData.map((c) => c.language)}
                />
                <ComparisonRow
                  label="الشهادة"
                  icon={Award}
                  values={selectedCoursesData.map((c) => (c.certificate ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="المشرف"
                  icon={MessageSquare}
                  values={selectedCoursesData.map((c) => (c.features.mentorSupport ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="المشاريع"
                  values={selectedCoursesData.map((c) => c.features.projects + " مشاريع")}
                />
                <ComparisonRow
                  label="الاختبارات"
                  icon={FileText}
                  values={selectedCoursesData.map((c) => c.features.quizzes + " اختبار")}
                />
                <ComparisonRow
                  label="الدروس المصورة"
                  icon={Video}
                  values={selectedCoursesData.map((c) => (c.features.videoLessons ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="الملفات القابلة للتحميل"
                  icon={Download}
                  values={selectedCoursesData.map((c) => (c.features.downloadableResources ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="الوصول مدى الحياة"
                  values={selectedCoursesData.map((c) => (c.features.lifetimeAccess ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="الوصول من الهاتف"
                  icon={BookOpen}
                  values={selectedCoursesData.map((c) => (c.features.mobileAccess ? "نعم" : "لا"))}
                />
                <ComparisonRow
                  label="الوصول بدون إنترنت"
                  values={selectedCoursesData.map((c) => (c.features.offlineAccess ? "نعم" : "لا"))}
                />
              </div>

              {/* Features Comparison */}
              <div className="p-6 bg-gray-50">
                <h3 className="font-bold mb-4">المواضيع المشمولة</h3>
                <div
                  className={`grid grid-cols-${selectedCourses.length + 1} gap-4`}
                >
                  <div></div>
                  {selectedCoursesData.map((course, courseIndex) => (
                    <div key={course.id} className="space-y-2">
                      {course.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full inline-block ml-2" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Clear All */}
          {selectedCourses.length > 0 && (
            <div className="text-center mt-6">
              <Button variant="outline" onClick={() => setSelectedCourses([])}>
                مسح الكل والبدء من جديد
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
