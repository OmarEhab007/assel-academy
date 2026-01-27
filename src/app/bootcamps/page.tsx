"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  SlidersHorizontal,
  Grid3x3,
  List,
  Clock,
  Users,
  Calendar,
  ArrowLeft,
  Star,
  TrendingUp,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Award,
} from "lucide-react";
import { bootcamps, categories, levels, durations, priceRanges, languages } from "@/data/courses";

type ViewMode = "grid" | "list";

export default function BootcampsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedDuration, setSelectedDuration] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 9;

  // Filter bootcamps
  const filteredBootcamps = useMemo(() => {
    return bootcamps.filter((bootcamp) => {
      const matchesSearch =
        bootcamp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bootcamp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bootcamp.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === "all" || bootcamp.category === selectedCategory;
      const matchesLevel = selectedLevel === "all" || bootcamp.level === selectedLevel;
      const matchesLanguage = selectedLanguage === "all" || bootcamp.language === selectedLanguage;

      const matchesDuration = () => {
        if (selectedDuration === "all") return true;
        const weeks = parseInt(bootcamp.duration);
        if (selectedDuration === "1-4") return weeks >= 1 && weeks <= 4;
        if (selectedDuration === "5-8") return weeks >= 5 && weeks <= 8;
        if (selectedDuration === "9-12") return weeks >= 9 && weeks <= 12;
        if (selectedDuration === "12+") return weeks > 12;
        return true;
      };

      const matchesPrice = () => {
        if (selectedPrice === "all") return true;
        if (selectedPrice === "free") return bootcamp.price === 0;
        if (selectedPrice === "0-500") return bootcamp.price > 0 && bootcamp.price <= 500;
        if (selectedPrice === "500-1000") return bootcamp.price > 500 && bootcamp.price <= 1000;
        if (selectedPrice === "1000+") return bootcamp.price > 1000;
        return true;
      };

      return matchesSearch && matchesCategory && matchesLevel && matchesDuration() && matchesPrice() && matchesLanguage;
    });
  }, [searchQuery, selectedCategory, selectedLevel, selectedDuration, selectedPrice, selectedLanguage]);

  // Pagination
  const totalPages = Math.ceil(filteredBootcamps.length / itemsPerPage);
  const paginatedBootcamps = filteredBootcamps.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedLevel("all");
    setSelectedDuration("all");
    setSelectedPrice("all");
    setSelectedLanguage("all");
    setCurrentPage(1);
  };

  const activeFiltersCount = [
    selectedCategory !== "all",
    selectedLevel !== "all",
    selectedDuration !== "all",
    selectedPrice !== "all",
    selectedLanguage !== "all",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 text-base px-4 py-2">
              <TrendingUp className="w-4 h-4 ml-2" />
              تدريب موجه للتوظيف
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              المعسكرات التدريبية المهنية
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              معسكرات تدريبية مكثفة من شهر إلى 9 أشهر مصممة لتجهيزك لسوق العمل.
              احصل على شهادات معتمدة وابدأ مسيرتك المهنية في التقنية.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث عن معسكرات، مهارات، أو تقنيات..."
                className="pr-12 pl-4 py-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-white">{bootcamps.length}+</div>
                <div className="text-sm text-white/70">معسكر تدريبي</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-white">8,000+</div>
                <div className="text-sm text-white/70">خريج ناجح</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-white">95%</div>
                <div className="text-sm text-white/70">معدل التوظيف</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold text-white">4.8</div>
                <div className="text-sm text-white/70">تقييم الطلاب</div>
              </div>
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
                    <SlidersHorizontal className="w-5 h-5" />
                    التصفية
                  </h3>
                  {activeFiltersCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                      مسح الكل
                    </Button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">التصنيف</label>
                    <div className="space-y-2">
                      {categories.filter(cat => cat.value === "all" || bootcamps.some(b => b.category === cat.value)).map((cat) => (
                        <button
                          key={cat.value}
                          onClick={() => {
                            setSelectedCategory(cat.value);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedCategory === cat.value
                              ? "bg-primary text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{cat.label}</span>
                            <span className="text-xs opacity-70">{cat.count}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Level Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">المستوى</label>
                    <div className="space-y-2">
                      {levels.map((level) => (
                        <button
                          key={level.value}
                          onClick={() => {
                            setSelectedLevel(level.value);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedLevel === level.value
                              ? "bg-primary text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {level.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Duration Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">المدة</label>
                    <div className="space-y-2">
                      {durations.map((duration) => (
                        <button
                          key={duration.value}
                          onClick={() => {
                            setSelectedDuration(duration.value);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedDuration === duration.value
                              ? "bg-primary text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {duration.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Price Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">السعر</label>
                    <div className="space-y-2">
                      {priceRanges.map((price) => (
                        <button
                          key={price.value}
                          onClick={() => {
                            setSelectedPrice(price.value);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedPrice === price.value
                              ? "bg-primary text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {price.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Language Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">اللغة</label>
                    <div className="space-y-2">
                      {languages.map((lang) => (
                        <button
                          key={lang.value}
                          onClick={() => {
                            setSelectedLanguage(lang.value);
                            setCurrentPage(1);
                          }}
                          className={`w-full text-right px-3 py-2 rounded-lg text-sm transition-colors ${
                            selectedLanguage === lang.value
                              ? "bg-primary text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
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
                  <div className="flex items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                      عرض <span className="font-semibold text-foreground">{filteredBootcamps.length}</span> من{" "}
                      <span className="font-semibold text-foreground">{bootcamps.length}</span> معسكر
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

                    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                      <Button
                        variant={viewMode === "grid" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("grid")}
                        className="h-8 w-8 p-0"
                      >
                        <Grid3x3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant={viewMode === "list" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setViewMode("list")}
                        className="h-8 w-8 p-0"
                      >
                        <List className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bootcamps Grid/List */}
              {filteredBootcamps.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">لم يتم العثور على نتائج</h3>
                    <p className="text-muted-foreground mb-6">
                      لم نتمكن من العثور على معسكرات تطابق معاييرك. جرب تعديل التصفية.
                    </p>
                    <Button onClick={clearFilters}>مسح جميع التصفية</Button>
                  </div>
                </Card>
              ) : (
                <>
                  <div className={viewMode === "grid"
                    ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-6"
                  }>
                    {paginatedBootcamps.map((bootcamp) => (
                      <Card
                        key={bootcamp.id}
                        className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 ${
                          viewMode === "list" ? "flex flex-col sm:flex-row" : ""
                        }`}
                      >
                        {viewMode === "grid" ? (
                          <>
                            <CardHeader className="pb-4">
                              <div className="flex items-start justify-between mb-4">
                                <div className="flex flex-wrap gap-2">
                                  {bootcamp.isBestseller && (
                                    <Badge className="bg-orange-500">
                                      الأكثر مبيعاً
                                    </Badge>
                                  )}
                                  {bootcamp.isFeatured && (
                                    <Badge className="bg-purple-500">
                                      مميز
                                    </Badge>
                                  )}
                                </div>
                                <Badge variant="outline">{bootcamp.level}</Badge>
                              </div>

                              <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                                {bootcamp.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">{bootcamp.subtitle}</p>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {bootcamp.description}
                              </p>

                              {/* Instructor */}
                              <div className="flex items-center gap-3 py-3 border-y">
                                <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                  {bootcamp.instructor.image}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">{bootcamp.instructor.name}</p>
                                  <p className="text-xs text-muted-foreground truncate">{bootcamp.instructor.title}</p>
                                </div>
                              </div>

                              {/* Rating */}
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  <span className="font-semibold">{bootcamp.rating}</span>
                                  <span className="text-sm text-muted-foreground">
                                    ({bootcamp.reviewsCount})
                                  </span>
                                </div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                  <Users className="w-4 h-4" />
                                  <span>{bootcamp.studentsEnrolled.toLocaleString()}</span>
                                </div>
                              </div>

                              {/* Info */}
                              <div className="grid grid-cols-2 gap-3 pt-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  <span>{bootcamp.duration}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <MapPin className="w-4 h-4 text-muted-foreground" />
                                  <span className="truncate">{bootcamp.format}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm col-span-2">
                                  <Calendar className="w-4 h-4 text-muted-foreground" />
                                  <span>يبدأ: {bootcamp.startDate}</span>
                                </div>
                              </div>

                              {/* Price */}
                              <div className="pt-2">
                                {bootcamp.price === 0 ? (
                                  <div className="text-2xl font-bold text-green-600">مجاني</div>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <div className="text-2xl font-bold">{bootcamp.price} ريال</div>
                                    {bootcamp.originalPrice && (
                                      <div className="text-sm text-muted-foreground line-through">
                                        {bootcamp.originalPrice} ريال
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </CardContent>

                            <CardFooter>
                              <Button className="w-full group-hover:bg-primary" asChild>
                                <Link href={`/bootcamps/${bootcamp.id}`}>
                                  عرض التفاصيل
                                  <ArrowLeft className="w-4 h-4 mr-2" />
                                </Link>
                              </Button>
                            </CardFooter>
                          </>
                        ) : (
                          <div className="flex flex-col sm:flex-row w-full">
                            <div className="flex-1 p-6">
                              <div className="flex flex-wrap gap-2 mb-3">
                                {bootcamp.isBestseller && (
                                  <Badge className="bg-orange-500">الأكثر مبيعاً</Badge>
                                )}
                                {bootcamp.isFeatured && (
                                  <Badge className="bg-purple-500">مميز</Badge>
                                )}
                                <Badge variant="outline">{bootcamp.level}</Badge>
                              </div>

                              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {bootcamp.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {bootcamp.description}
                              </p>

                              <div className="flex flex-wrap items-center gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                    {bootcamp.instructor.image}
                                  </div>
                                  <span>{bootcamp.instructor.name}</span>
                                </div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  <span className="font-semibold">{bootcamp.rating}</span>
                                  <span className="text-muted-foreground">({bootcamp.reviewsCount})</span>
                                </div>
                                <Separator orientation="vertical" className="h-4" />
                                <div className="flex items-center gap-1">
                                  <Users className="w-4 h-4" />
                                  <span>{bootcamp.studentsEnrolled.toLocaleString()} متدرب</span>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{bootcamp.duration}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{bootcamp.format}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>يبدأ: {bootcamp.startDate}</span>
                                </div>
                              </div>
                            </div>

                            <div className="sm:w-64 p-6 bg-gray-50 flex flex-col justify-between">
                              <div>
                                {bootcamp.price === 0 ? (
                                  <div className="text-3xl font-bold text-green-600 mb-2">مجاني</div>
                                ) : (
                                  <div className="mb-2">
                                    <div className="text-3xl font-bold">{bootcamp.price} ريال</div>
                                    {bootcamp.originalPrice && (
                                      <div className="text-sm text-muted-foreground line-through">
                                        {bootcamp.originalPrice} ريال
                                      </div>
                                    )}
                                  </div>
                                )}
                                {bootcamp.certificate && (
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                                    <Award className="w-4 h-4" />
                                    <span>شهادة معتمدة</span>
                                  </div>
                                )}
                              </div>

                              <Button className="w-full" asChild>
                                <Link href={`/bootcamps/${bootcamp.id}`}>
                                  عرض التفاصيل
                                  <ArrowLeft className="w-4 h-4 mr-2" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        )}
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            غير متأكد من المعسكر المناسب لك؟
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            يمكن لمستشارينا مساعدتك في إيجاد البرنامج المثالي بناءً على أهدافك وخبرتك وجدولك الزمني.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">تحدث مع مستشار</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/faq">الأسئلة الشائعة</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
