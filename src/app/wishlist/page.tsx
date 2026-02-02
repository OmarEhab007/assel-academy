"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Heart,
  Trash2,
  ArrowLeft,
  Share2,
  Grid3x3,
  List,
  Search,
  Star,
  Users,
  Clock,
  BookOpen,
  Calendar,
} from "lucide-react";

// Mock wishlist data (in real app, this would come from user's wishlist)
const initialWishlistItems = [
  {
    id: 1,
    type: "course",
    title: "تطوير تطبيقات الويب الحديثة باستخدام React",
    subtitle: "من المبتدئ إلى الاحتراف",
    description: "تعلم بناء تطبيقات ويب تفاعلية وقوية باستخدام React و Redux و Next.js",
    instructor: { name: "أحمد المحمد", title: "مهندس برمجيات سابق في Google", image: "أ" },
    price: 450,
    originalPrice: 600,
    rating: 4.8,
    reviewsCount: 1240,
    studentsEnrolled: 8540,
    duration: "8 أسابيع",
    level: "متوسط",
    category: "البرمجة",
    tags: ["React", "JavaScript", "Frontend", "Web Development"],
    isBestseller: true,
    image: "⚛️",
    dateAdded: "2026-01-10",
  },
  {
    id: 2,
    type: "bootcamp",
    title: "معسكر الذكاء الاصطناعي الشامل",
    subtitle: "دبلومة متخصصة في AI والتعلم الآلي",
    description: "برنامج تدريبي مكثف يغطي كل ما تحتاجه للبدء في مسيرتك في الذكاء الاصطناعي",
    instructor: { name: "د. سارة العلي", title: "خبيرة في التعلم الآلي", image: "س" },
    price: 2500,
    originalPrice: 3000,
    rating: 4.9,
    reviewsCount: 890,
    studentsEnrolled: 1200,
    duration: "12 أسبوع",
    level: "متقدم",
    category: "الذكاء الاصطناعي",
    tags: ["AI", "Machine Learning", "Python", "Data Science"],
    isFeatured: true,
    image: "🤖",
    startDate: "2026-03-01",
    dateAdded: "2026-01-15",
  },
  {
    id: 3,
    type: "course",
    title: "تصميم واجهات المستخدم UI/UX",
    subtitle: "فن تصميم تجارب مستخدم استثنائية",
    description: "تعلم مبادئ تصميم UI/UX، أبحاث المستخدم، التصميم التفاعلي، والأدوات الاحترافية",
    instructor: { name: "فاطمة السعيد", title: "مصممة منتجات في Airbnb", image: "ف" },
    price: 380,
    originalPrice: 450,
    rating: 4.7,
    reviewsCount: 2100,
    studentsEnrolled: 12400,
    duration: "6 أسابيع",
    level: "مبتدئ",
    category: "التصميم",
    tags: ["UI/UX", "Figma", "Design", "User Research"],
    isBestseller: false,
    image: "🎨",
    dateAdded: "2026-01-18",
  },
];

type ViewMode = "grid" | "list";

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState(initialWishlistItems);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // Filter wishlist items
  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return wishlistItems.filter((item) =>
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [wishlistItems, searchQuery]);

  const handleRemoveFromWishlist = (id: number) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleShareWishlist = () => {
    if (navigator.share) {
      navigator.share({
        title: "قائمة رغباتي من أكاديمية أصيل",
        text: "انظر إلى هذه الدورات الرائعة التي أريد التسجيل فيها!",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("تم نسخ رابط القائمة إلى الحافظة");
    }
  };

  const { totalPrice, totalSavings } = useMemo(() => {
    const originalPrice = wishlistItems.reduce((sum, item) => sum + (item.originalPrice || item.price), 0);
    const price = wishlistItems.reduce((sum, item) => sum + item.price, 0);
    return { totalPrice: price, totalSavings: originalPrice - price };
  }, [wishlistItems]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-8 h-8 fill-white" />
              <h1 className="text-3xl md:text-4xl font-bold">قائمة الرغبات</h1>
            </div>
            <p className="text-purple-100 text-lg mb-6">
              {wishlistItems.length} دورة ومعسكر محفوظة في قائمة رغباتك
            </p>

            {/* Stats Bar */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{wishlistItems.length}</div>
                <div className="text-sm text-purple-200">عناصر</div>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-2xl font-bold">{totalPrice.toLocaleString()}</div>
                <div className="text-sm text-purple-200">ريال (السعر الحالي)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-300">{totalSavings.toLocaleString()}</div>
                <div className="text-sm text-purple-200">ريال (توفير محتمل)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Toolbar */}
          <div className="bg-white rounded-xl shadow-sm border p-4 mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="ابحث في قائمة رغباتك..."
                    className="pr-11"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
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

                <Button variant="outline" size="sm" onClick={handleShareWishlist}>
                  <Share2 className="w-4 h-4 ml-2" />
                  مشاركة
                </Button>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <Card className="p-12 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">قائمة الرغبات فارغة</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery
                    ? "لم نتمكن من العثور على نتائج في قائمة رغباتك"
                    : "ابدأ بإضافة الدورات والمعسكرات التي تهمك إلى قائمة الرغبات"}
                </p>
                {!searchQuery && (
                  <Button asChild>
                    <Link href="/courses">
                      تصفح الدورات
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    </Link>
                  </Button>
                )}
              </div>
            </Card>
          )}

          {/* Wishlist Items */}
          {filteredItems.length > 0 && (
            <div
              className={
                viewMode === "grid"
                  ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6"
                  : "space-y-6"
              }
            >
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 ${
                    viewMode === "list" ? "flex flex-col sm:flex-row" : ""
                  }`}
                >
                  {viewMode === "grid" ? (
                    <>
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex flex-wrap gap-2">
                            {item.isBestseller && (
                              <Badge className="bg-orange-500">الأكثر مبيعاً</Badge>
                            )}
                            {item.isFeatured && (
                              <Badge className="bg-purple-500">مميز</Badge>
                            )}
                          </div>
                          <Badge variant="outline">{item.level}</Badge>
                        </div>

                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{item.subtitle}</p>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>

                        {/* Instructor */}
                        <div className="flex items-center gap-3 py-3 border-y">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                            {item.instructor.image}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">
                              {item.instructor.name}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {item.instructor.title}
                            </p>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{item.rating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({item.reviewsCount})
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{item.studentsEnrolled.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>{item.duration}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span>{item.type === "course" ? "دورة" : "معسكر"}</span>
                          </div>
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
                              {item.originalPrice > item.price && (
                                <div className="text-sm text-muted-foreground line-through">
                                  {item.originalPrice} ريال
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </CardContent>

                      <CardFooter className="flex flex-col gap-2">
                        <Button className="w-full" asChild>
                          <Link
                            href={
                              item.type === "course"
                                ? `/courses/${item.id}`
                                : `/bootcamps/${item.id}`
                            }
                          >
                            عرض التفاصيل
                            <ArrowLeft className="w-4 h-4 mr-2" />
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleRemoveFromWishlist(item.id)}
                        >
                          <Trash2 className="w-4 h-4 ml-2" />
                          إزالة من القائمة
                        </Button>
                      </CardFooter>
                    </>
                  ) : (
                    <div className="flex flex-col sm:flex-row w-full">
                      <div className="flex-1 p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.isBestseller && (
                            <Badge className="bg-orange-500">الأكثر مبيعاً</Badge>
                          )}
                          {item.isFeatured && (
                            <Badge className="bg-purple-500">مميز</Badge>
                          )}
                          <Badge variant="outline">{item.level}</Badge>
                          <Badge variant="secondary">{item.type === "course" ? "دورة" : "معسكر"}</Badge>
                        </div>

                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">{item.subtitle}</p>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {item.instructor.image}
                            </div>
                            <span>{item.instructor.name}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{item.rating}</span>
                            <span className="text-muted-foreground">({item.reviewsCount})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>{item.studentsEnrolled.toLocaleString()} متدرب</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{item.duration}</span>
                          </div>
                          {item.startDate && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>يبدأ: {item.startDate}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="sm:w-64 p-6 bg-gray-50 flex flex-col justify-between">
                        <div>
                          {item.price === 0 ? (
                            <div className="text-3xl font-bold text-green-600 mb-2">مجاني</div>
                          ) : (
                            <div className="mb-2">
                              <div className="text-3xl font-bold">
                                {item.price} ريال
                              </div>
                              {item.originalPrice > item.price && (
                                <div className="text-sm text-muted-foreground line-through">
                                  {item.originalPrice} ريال
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Button className="w-full" asChild>
                            <Link
                              href={
                                item.type === "course"
                                  ? `/courses/${item.id}`
                                  : `/bootcamps/${item.id}`
                              }
                            >
                              عرض التفاصيل
                              <ArrowLeft className="w-4 h-4 mr-2" />
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleRemoveFromWishlist(item.id)}
                          >
                            <Trash2 className="w-4 h-4 ml-2" />
                            إزالة
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {/* Browse More CTA */}
          {filteredItems.length > 0 && (
            <div className="mt-12 text-center">
              <Card className="max-w-2xl mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-2">هل تريد المزيد؟</h3>
                  <p className="text-muted-foreground mb-4">
                    تصفح مجموعتنا الكاملة من الدورات والمعسكرات التدريبية
                  </p>
                  <Button asChild>
                    <Link href="/courses">
                      تصفح جميع الدورات
                      <ArrowLeft className="w-4 h-4 mr-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
