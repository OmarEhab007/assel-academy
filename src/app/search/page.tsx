"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  SlidersHorizontal,
  Clock,
  Users,
  Calendar,
  ArrowLeft,
  Star,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  TrendingUp,
  Newspaper,
  Filter,
  X,
} from "lucide-react";
import { onlineCourses, bootcamps } from "@/data/courses";

// Sample news data (in real app, this would come from API)
const news = [
  {
    id: 1,
    title: "إطلاق برنامج التدريب المهني الجديد في الذكاء الاصطناعي",
    excerpt: "أعلنت أكاديمية أصيل عن إطلاق برنامج تدريبي مكثف متخصص في الذكاء الاصطناعي وتعلم الآلة...",
    category: "أخبار البرامج",
    date: "2026-01-20",
    image: "🤖",
    type: "news",
  },
  {
    id: 2,
    title: "شراكة استراتيجية مع شركات تقنية عالمية",
    excerpt: "وقعت الأكاديمية اتفاقيات تعاون مع كبرى الشركات التقنية لتوفير فرص توظيف للخريجين...",
    category: "شراكات",
    date: "2026-01-18",
    image: "🤝",
    type: "news",
  },
  {
    id: 3,
    title: "احتفال بتخريج الدورة الثانية من معسكر تطوير الويب",
    excerpt: "احتفلت أكاديمية أصيل بتخريج 150 متدرباً من معسكر تطوير الويب بنجاح معدل توظيف 92%...",
    category: "تخرج",
    date: "2026-01-15",
    image: "🎓",
    type: "news",
  },
];

type ContentType = "all" | "courses" | "bootcamps" | "news";
type SortOption = "relevance" | "date" | "rating" | "popularity";

interface SearchResult {
  id: number;
  title: string;
  type: string;
  description?: string;
  excerpt?: string;
  subtitle?: string;
  category?: string;
  date?: string;
  level?: string;
  duration?: string;
  price?: number;
  originalPrice?: number;
  rating?: number;
  reviewsCount?: number;
  studentsEnrolled?: number;
  instructor?: { name: string; title: string; image: string };
  tags?: string[];
  format?: string;
  startDate?: string;
  isBestseller?: boolean;
  isFeatured?: boolean;
  image?: string;
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [contentType, setContentType] = useState<ContentType>("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedDuration, setSelectedDuration] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 9;

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Filter and search logic
  const { results, totalCount } = useMemo(() => {
    let filteredResults: SearchResult[] = [];

    // Filter by content type
    if (contentType === "all" || contentType === "courses") {
      filteredResults = [...filteredResults, ...onlineCourses.map(c => ({ ...c, type: "course" }))];
    }
    if (contentType === "all" || contentType === "bootcamps") {
      filteredResults = [...filteredResults, ...bootcamps.map(b => ({ ...b, type: "bootcamp" }))];
    }
    if (contentType === "all" || contentType === "news") {
      filteredResults = [...filteredResults, ...news.map(n => ({ ...n, type: "news" }))];
    }

    // Apply search query
    if (debouncedQuery) {
      const query = debouncedQuery.toLowerCase();
      filteredResults = filteredResults.filter(item => {
        if (item.type === "news") {
          return item.title.toLowerCase().includes(query) ||
                 (item.excerpt?.toLowerCase().includes(query) ?? false) ||
                 (item.category?.toLowerCase().includes(query) ?? false);
        }
        return item.title.toLowerCase().includes(query) ||
               (item.description?.toLowerCase().includes(query) ?? false) ||
               (item.tags?.some((tag: string) => tag.toLowerCase().includes(query)) ?? false);
      });
    }

    // Apply filters (only for courses and bootcamps)
    filteredResults = filteredResults.filter(item => {
      if (item.type === "news") return true;

      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesLevel = selectedLevel === "all" || item.level === selectedLevel;

      const matchesDuration = () => {
        if (selectedDuration === "all") return true;
        if (!item.duration) return false;
        const weeks = parseInt(item.duration);
        if (selectedDuration === "1-4") return weeks >= 1 && weeks <= 4;
        if (selectedDuration === "5-8") return weeks >= 5 && weeks <= 8;
        if (selectedDuration === "9-12") return weeks >= 9 && weeks <= 12;
        if (selectedDuration === "12+") return weeks > 12;
        return true;
      };

      const matchesPrice = () => {
        if (selectedPrice === "all") return true;
        const price = item.price ?? 0;
        if (selectedPrice === "free") return price === 0;
        if (selectedPrice === "0-500") return price > 0 && price <= 500;
        if (selectedPrice === "500-1000") return price > 500 && price <= 1000;
        if (selectedPrice === "1000+") return price > 1000;
        return true;
      };

      return matchesCategory && matchesLevel && matchesDuration() && matchesPrice();
    });

    // Sort results
    filteredResults = filteredResults.sort((a, b) => {
      if (sortBy === "date") {
        // News first, then by date
        if (a.date && b.date) return new Date(b.date).getTime() - new Date(a.date).getTime();
        return 0;
      }
      if (sortBy === "rating") {
        if (a.rating && b.rating) return b.rating - a.rating;
        return 0;
      }
      if (sortBy === "popularity") {
        const aStudents = a.studentsEnrolled || 0;
        const bStudents = b.studentsEnrolled || 0;
        return bStudents - aStudents;
      }
      // Default: relevance (search query match)
      return 0;
    });

    return {
      results: filteredResults,
      totalCount: filteredResults.length,
    };
  }, [debouncedQuery, contentType, selectedCategory, selectedLevel, selectedDuration, selectedPrice, sortBy]);

  // Pagination
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedResults = results.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLevel("all");
    setSelectedDuration("all");
    setSelectedPrice("all");
    setSortBy("relevance");
    setCurrentPage(1);
  };

  const activeFiltersCount = [
    selectedCategory !== "all",
    selectedLevel !== "all",
    selectedDuration !== "all",
    selectedPrice !== "all",
  ].filter(Boolean).length;

  // Get result icon based on type
  const getResultIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-5 h-5" />;
      case "bootcamp":
        return <TrendingUp className="w-5 h-5" />;
      case "news":
        return <Newspaper className="w-5 h-5" />;
      default:
        return null;
    }
  };

  // Get result badge color
  const getBadgeColor = (type: string) => {
    switch (type) {
      case "course":
        return "bg-blue-100 text-blue-700";
      case "bootcamp":
        return "bg-purple-100 text-purple-700";
      case "news":
        return "bg-green-100 text-green-700";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              بحث في المحتوى
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              ابحث عن الدورات، المعسكرات التدريبية، والأخبار لتجد ما يناسبك
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث عن دورة، معسكر، أو خبر..."
                className="pr-12 pl-4 py-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className={`lg:w-80 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div className="bg-white rounded-xl shadow-sm border p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    التصفية
                  </h3>
                  {activeFiltersCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      مسح الكل
                    </Button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Content Type */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">نوع المحتوى</label>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant={contentType === "all" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setContentType("all");
                          setCurrentPage(1);
                        }}
                      >
                        الكل
                      </Button>
                      <Button
                        variant={contentType === "courses" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setContentType("courses");
                          setCurrentPage(1);
                        }}
                      >
                        الدورات
                      </Button>
                      <Button
                        variant={contentType === "bootcamps" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setContentType("bootcamps");
                          setCurrentPage(1);
                        }}
                      >
                        المعسكرات
                      </Button>
                      <Button
                        variant={contentType === "news" ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setContentType("news");
                          setCurrentPage(1);
                        }}
                      >
                        الأخبار
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Category Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">التصنيف</label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedCategory("all");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === "all"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        جميع التصنيفات
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCategory("programming");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === "programming"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        البرمجة والتطوير
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCategory("design");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === "design"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        التصميم
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCategory("data");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === "data"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        البيانات والذكاء الاصطناعي
                      </button>
                      <button
                        onClick={() => {
                          setSelectedCategory("cybersecurity");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedCategory === "cybersecurity"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        الأمن السيبراني
                      </button>
                    </div>
                  </div>

                  <Separator />

                  {/* Level Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">المستوى</label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedLevel("all");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLevel === "all"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        جميع المستويات
                      </button>
                      <button
                        onClick={() => {
                          setSelectedLevel("beginner");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLevel === "beginner"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        مبتدئ
                      </button>
                      <button
                        onClick={() => {
                          setSelectedLevel("intermediate");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLevel === "intermediate"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        متوسط
                      </button>
                      <button
                        onClick={() => {
                          setSelectedLevel("advanced");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedLevel === "advanced"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        متقدم
                      </button>
                    </div>
                  </div>

                  <Separator />

                  {/* Duration Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">المدة</label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedDuration("all");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedDuration === "all"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        جميع المدد
                      </button>
                      <button
                        onClick={() => {
                          setSelectedDuration("1-4");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedDuration === "1-4"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        أقل من 4 أسابيع
                      </button>
                      <button
                        onClick={() => {
                          setSelectedDuration("5-8");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedDuration === "5-8"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        4-8 أسابيع
                      </button>
                      <button
                        onClick={() => {
                          setSelectedDuration("9-12");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedDuration === "9-12"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        2-3 أشهر
                      </button>
                      <button
                        onClick={() => {
                          setSelectedDuration("12+");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedDuration === "12+"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        أكثر من 3 أشهر
                      </button>
                    </div>
                  </div>

                  <Separator />

                  {/* Price Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">السعر</label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setSelectedPrice("all");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedPrice === "all"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        جميع الأسعار
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPrice("free");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedPrice === "free"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        مجاني
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPrice("0-500");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedPrice === "0-500"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        أقل من 500 ريال
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPrice("500-1000");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedPrice === "500-1000"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        500-1000 ريال
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPrice("1000+");
                          setCurrentPage(1);
                        }}
                        className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                          selectedPrice === "1000+"
                            ? "bg-primary text-white"
                            : "hover:bg-gray-100"
                        }`}
                      >
                        أكثر من 1000 ريال
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <p className="text-sm text-muted-foreground">
                      {searchQuery ? (
                        <>
                          نتائج البحث: <span className="font-semibold text-foreground">{totalCount}</span> نتيجة
                        </>
                      ) : (
                        <>
                          عرض <span className="font-semibold text-foreground">{totalCount}</span> نتيجة
                        </>
                      )}
                    </p>
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary">
                        {activeFiltersCount} فلتر نشط
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowFilters(!showFilters)}
                      className="lg:hidden"
                    >
                      <SlidersHorizontal className="w-4 h-4 ml-2" />
                      التصفية
                    </Button>

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="ترتيب النتائج"
                      className="px-3 py-2 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="relevance">الصلة</option>
                      <option value="date">الأحدث</option>
                      <option value="rating">التقييم</option>
                      <option value="popularity">الأكثر شعبية</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Results */}
              {paginatedResults.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">لم يتم العثور على نتائج</h3>
                    <p className="text-muted-foreground mb-6">
                      {searchQuery
                        ? "لم نتمكن من العثور على نتائج مطابقة لبحثك. جرب كلمات مختلفة أو عيّر التصفية."
                        : "ابدأ بالبحث للعثور على دورات، معسكرات، أو أخبار."
                      }
                    </p>
                    {activeFiltersCount > 0 && (
                      <Button onClick={clearFilters}>مسح جميع التصفية</Button>
                    )}
                  </div>
                </Card>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {paginatedResults.map((item) => (
                      <Card
                        key={item.id}
                        className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50"
                      >
                        <CardHeader className="pb-4">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex flex-wrap gap-2">
                              <Badge className={getBadgeColor(item.type)}>
                                <span className="flex items-center gap-1">
                                  {getResultIcon(item.type)}
                                  {item.type === "course" && "دورة"}
                                  {item.type === "bootcamp" && "معسكر"}
                                  {item.type === "news" && "خبر"}
                                </span>
                              </Badge>
                              {item.isBestseller && (
                                <Badge className="bg-orange-500">الأكثر مبيعاً</Badge>
                              )}
                              {item.isFeatured && (
                                <Badge className="bg-purple-500">مميز</Badge>
                              )}
                            </div>
                            {item.level && (
                              <Badge variant="outline">{item.level}</Badge>
                            )}
                          </div>

                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                          {item.subtitle && (
                            <p className="text-sm text-muted-foreground mt-1">{item.subtitle}</p>
                          )}
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {item.description || item.excerpt}
                          </p>

                          {item.type === "news" ? (
                            // News Item
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              <span>{item.date ? new Date(item.date).toLocaleDateString("ar-SA") : "-"}</span>
                            </div>
                          ) : (
                            // Course/Bootcamp Item
                            <>
                              {/* Instructor */}
                              <div className="flex items-center gap-3 py-3 border-y">
                                <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                  {item.instructor?.image || "?"}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">
                                    {item.instructor?.name || "مستشار الأكاديمية"}
                                  </p>
                                  <p className="text-xs text-muted-foreground truncate">
                                    {item.instructor?.title || "مدرب معتمد"}
                                  </p>
                                </div>
                              </div>

                              {/* Rating */}
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  <span className="font-semibold">{item.rating || 0}</span>
                                  <span className="text-sm text-muted-foreground">
                                    ({item.reviewsCount || 0})
                                  </span>
                                </div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <Users className="w-4 h-4" />
                                  <span>{(item.studentsEnrolled || 0).toLocaleString()}</span>
                                </div>
                              </div>

                              {/* Info */}
                              <div className="grid grid-cols-2 gap-3 pt-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  <span>{item.duration || "-"}</span>
                                </div>
                                {item.format && (
                                  <div className="flex items-center gap-2 text-sm">
                                    <BookOpen className="w-4 h-4 text-muted-foreground" />
                                    <span className="truncate">{item.format}</span>
                                  </div>
                                )}
                                {item.startDate && (
                                  <div className="flex items-center gap-2 text-sm col-span-2">
                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                    <span>يبدأ: {item.startDate}</span>
                                  </div>
                                )}
                              </div>

                              {/* Price */}
                              <div className="pt-2">
                                {item.price === 0 ? (
                                  <div className="text-2xl font-bold text-green-600">مجاني</div>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <div className="text-2xl font-bold">
                                      {item.price} ريال
                                    </div>
                                    {item.originalPrice && (
                                      <div className="text-sm text-muted-foreground line-through">
                                        {item.originalPrice} ريال
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </CardContent>

                        <CardFooter>
                          <Button className="w-full" asChild>
                            <Link
                              href={
                                item.type === "course"
                                  ? `/courses/${item.id}`
                                  : item.type === "bootcamp"
                                  ? `/bootcamps/${item.id}`
                                  : `/news/${item.id}`
                              }
                            >
                              {item.type === "news" ? "قراءة المزيد" : "عرض التفاصيل"}
                              <ArrowLeft className="w-4 h-4 mr-2" />
                            </Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>

                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let page;
                        if (totalPages <= 5) {
                          page = i + 1;
                        } else if (currentPage <= 3) {
                          page = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          page = totalPages - 4 + i;
                        } else {
                          page = currentPage - 2 + i;
                        }
                        return (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="w-10"
                          >
                            {page}
                          </Button>
                        );
                      })}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
