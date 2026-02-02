"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Play,
  Clock,
  CheckCircle,
  Filter,
  Search,
  Calendar,
  TrendingUp,
} from "lucide-react";

// Mock courses data
const enrolledCourses = [
  {
    id: 1,
    title: "تطوير تطبيقات الويب بـ React",
    instructor: "م. سارة أحمد",
    progress: 65,
    thumbnail: "/api/placeholder/400/200",
    category: "تطوير الويب",
    level: "متوسط",
    totalLessons: 24,
    completedLessons: 16,
    duration: "12 ساعة",
    enrolledDate: "2026-01-15",
    lastAccessed: "منذ ساعتين",
    completedDate: "",
    certificateId: "",
    rating: 4.8,
    students: 1520,
    status: "in-progress",
  },
  {
    id: 2,
    title: "أساسيات الذكاء الاصطناعي",
    instructor: "د. محمد علي",
    progress: 40,
    thumbnail: "/api/placeholder/400/200",
    category: "الذكاء الاصطناعي",
    level: "مبتدئ",
    totalLessons: 18,
    completedLessons: 7,
    duration: "10 ساعات",
    enrolledDate: "2026-01-20",
    lastAccessed: "منذ يوم",
    completedDate: "",
    certificateId: "",
    rating: 4.9,
    students: 2340,
    status: "in-progress",
  },
  {
    id: 3,
    title: "تصميم واجهات المستخدم",
    instructor: "أ. فاطمة حسن",
    progress: 80,
    thumbnail: "/api/placeholder/400/200",
    category: "تصميم UI/UX",
    level: "متوسط",
    totalLessons: 20,
    completedLessons: 16,
    duration: "8 ساعات",
    enrolledDate: "2026-01-10",
    lastAccessed: "منذ 3 ساعات",
    completedDate: "",
    certificateId: "",
    rating: 4.7,
    students: 980,
    status: "in-progress",
  },
  {
    id: 4,
    title: "برمجة Python للمبتدئين",
    instructor: "م. أحمد خالد",
    progress: 25,
    thumbnail: "/api/placeholder/400/200",
    category: "البرمجة",
    level: "مبتدئ",
    totalLessons: 30,
    completedLessons: 8,
    duration: "15 ساعة",
    enrolledDate: "2026-01-22",
    lastAccessed: "منذ 3 أيام",
    completedDate: "",
    certificateId: "",
    rating: 4.6,
    students: 3200,
    status: "in-progress",
  },
];

const completedCourses = [
  {
    id: 5,
    title: "أساسيات JavaScript",
    instructor: "د. خالد سعيد",
    progress: 100,
    thumbnail: "/api/placeholder/400/200",
    category: "البرمجة",
    level: "مبتدئ",
    totalLessons: 25,
    completedLessons: 25,
    duration: "10 ساعات",
    enrolledDate: "2025-12-01",
    lastAccessed: "2026-01-05",
    completedDate: "2026-01-05",
    certificateId: "CERT-12345",
    rating: 4.9,
    students: 4500,
    status: "completed",
  },
  {
    id: 6,
    title: "Git و GitHub للمطورين",
    instructor: "م. ليلى محمود",
    progress: 100,
    thumbnail: "/api/placeholder/400/200",
    category: "أدوات التطوير",
    level: "مبتدئ",
    totalLessons: 15,
    completedLessons: 15,
    duration: "6 ساعات",
    enrolledDate: "2025-12-10",
    lastAccessed: "2025-12-20",
    completedDate: "2025-12-20",
    certificateId: "CERT-12346",
    rating: 4.8,
    students: 2100,
    status: "completed",
  },
  {
    id: 7,
    title: "HTML و CSS المتقدم",
    instructor: "أ. منى أحمد",
    progress: 100,
    thumbnail: "/api/placeholder/400/200",
    category: "تطوير الويب",
    level: "متوسط",
    totalLessons: 20,
    completedLessons: 20,
    duration: "8 ساعات",
    enrolledDate: "2025-11-15",
    lastAccessed: "2025-12-05",
    completedDate: "2025-12-05",
    certificateId: "CERT-12347",
    rating: 4.7,
    students: 1850,
    status: "completed",
  },
];

const savedCourses = [
  {
    id: 8,
    title: "تطوير تطبيقات Android",
    instructor: "م. عمر حسن",
    thumbnail: "/api/placeholder/400/200",
    category: "تطوير التطبيقات",
    level: "متقدم",
    totalLessons: 35,
    completedLessons: 0,
    progress: 0,
    duration: "20 ساعة",
    rating: 4.8,
    students: 1250,
    enrolledDate: "",
    lastAccessed: "",
    completedDate: "",
    certificateId: "",
    status: "saved",
  },
  {
    id: 9,
    title: "Node.js و Express",
    instructor: "د. رامي صالح",
    thumbnail: "/api/placeholder/400/200",
    category: "البرمجة الخلفية",
    level: "متوسط",
    totalLessons: 28,
    completedLessons: 0,
    progress: 0,
    duration: "14 ساعة",
    rating: 4.9,
    students: 2100,
    enrolledDate: "",
    lastAccessed: "",
    completedDate: "",
    certificateId: "",
    status: "saved",
  },
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const allCourses = [...enrolledCourses, ...completedCourses, ...savedCourses];
  const categories = ["الكل", "تطوير الويب", "البرمجة", "الذكاء الاصطناعي", "تصميم UI/UX", "أدوات التطوير"];

  const CourseCard = ({ course, showProgress = true }: { course: typeof enrolledCourses[0] | typeof completedCourses[0] | typeof savedCourses[0]; showProgress?: boolean }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-all border-purple-100 group">
      <div className="relative h-48 bg-gradient-to-br from-purple-100 to-purple-200 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Play className="w-16 h-16 text-purple-600 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all" />
        </div>
        <Badge className="absolute top-4 right-4 bg-white/90 text-purple-700">
          {course.category}
        </Badge>
        {course.level && (
          <Badge className="absolute top-4 left-4 bg-black/70 text-white">
            {course.level}
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          {course.instructor}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            {course.totalLessons} درس
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {course.duration}
          </div>
        </div>

        {showProgress && course.status !== "saved" && (
          <div>
            <div className="flex items-center justify-between mb-2 text-sm">
              <span className="text-muted-foreground">التقدم</span>
              <span className="font-semibold text-purple-600">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {course.completedLessons} من {course.totalLessons} دروس
            </p>
          </div>
        )}

        {course.status === "in-progress" && (
          <>
            <div className="pt-2 border-t text-xs text-muted-foreground">
              آخر دخول: {course.lastAccessed}
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
              <Play className="w-4 h-4 ml-2" />
              متابعة التعلم
            </Button>
          </>
        )}

        {course.status === "completed" && (
          <>
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-green-900">مكتملة</p>
                <p className="text-xs text-green-700">
                  أكملت في <span suppressHydrationWarning>{new Date(course.completedDate).toLocaleDateString('ar-SA')}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                إعادة المشاهدة
              </Button>
              <Button asChild className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700">
                <Link href={`/dashboard/certificates/${course.certificateId}`}>
                  الشهادة
                </Link>
              </Button>
            </div>
          </>
        )}

        {course.status === "saved" && (
          <>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-yellow-600" />
                <span>{course.rating}</span>
              </div>
              <div className="text-muted-foreground">
                {course.students} طالب
              </div>
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
              التسجيل في الدورة
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">دوراتي</h1>
        <p className="text-muted-foreground">
          إدارة ومتابعة جميع دوراتك التعليمية
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">جارية</p>
                <p className="text-2xl font-bold">{enrolledCourses.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Play className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">مكتملة</p>
                <p className="text-2xl font-bold">{completedCourses.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">محفوظة</p>
                <p className="text-2xl font-bold">{savedCourses.length}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">إجمالي الدروس</p>
                <p className="text-2xl font-bold">
                  {allCourses.reduce((sum, course) => sum + course.totalLessons, 0)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="border-purple-100">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="search"
                placeholder="ابحث عن دورة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pr-11 pl-4 rounded-xl border border-gray-200 focus:border-purple-300 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 ml-2" />
                <SelectValue placeholder="التصنيف" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="الترتيب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">الأحدث</SelectItem>
                <SelectItem value="progress">التقدم</SelectItem>
                <SelectItem value="name">الاسم</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Courses Tabs */}
      <Tabs defaultValue="enrolled" className="space-y-6">
        <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-3 gap-2">
          <TabsTrigger value="enrolled" className="gap-2">
            <Play className="w-4 h-4" />
            جارية ({enrolledCourses.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="gap-2">
            <CheckCircle className="w-4 h-4" />
            مكتملة ({completedCourses.length})
          </TabsTrigger>
          <TabsTrigger value="saved" className="gap-2">
            <BookOpen className="w-4 h-4" />
            محفوظة ({savedCourses.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="enrolled" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {completedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="saved" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {savedCourses.map((course) => (
              <CourseCard key={course.id} course={course} showProgress={false} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
