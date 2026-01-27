import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

const news = [
  {
    id: 1,
    title: "أكاديمية أصيل تشارك مع كاسبرسكي للتدريب على الأمن السيبراني",
    excerpt: "شراكة جديدة تجلب برامج شهادات الأمن السيبراني عالمية المستوى إلى المملكة العربية السعودية، مما يعزز منهجنا الأمني.",
    category: "شراكة",
    date: "20 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🔒",
    featured: true,
  },
  {
    id: 2,
    title: "هاكاثون عالمي 2026: الأكبر على الإطلاق بمشاركة 50,000 مشارك",
    excerpt: "مشاركة قياسية في حدث الهاكاثون السنوي الذي يتضمن تحديات الذكاء الاصطناعي والاستدامة من جميع أنحاء العالم.",
    category: "فعالية",
    date: "18 يناير 2026",
    readTime: "4 دقائق للقراءة",
    image: "🏆",
    featured: true,
  },
  {
    id: 3,
    title: "إطلاق معسكر تدريبي جديد للذكاء الاصطناعي بالشراكة مع IBM",
    excerpt: "برنامج شامل لمدة 16 أسبوعاً يغطي تعلم الآلة والتعلم العميق وتطبيقات الذكاء الاصطناعي يبدأ هذا الربيع.",
    category: "برنامج",
    date: "15 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "🤖",
    featured: false,
  },
  {
    id: 4,
    title: "خريجو أصيل يفوزون بـ 12 ميدالية ذهبية في ITEX 2026",
    excerpt: "أداء متميز من خريجينا في المعرض الدولي للتقنية في ماليزيا.",
    category: "إنجاز",
    date: "12 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🥇",
    featured: false,
  },
  {
    id: 5,
    title: "شراكة EC-Council توسع برامج الاختراق الأخلاقي",
    excerpt: "شهادات جديدة تشمل CEH و CPENT متاحة الآن لمحترفي الأمن الطموحين.",
    category: "شراكة",
    date: "10 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "🛡️",
    featured: false,
  },
  {
    id: 6,
    title: "التسجيل مفتوح الآن لمعسكرات ربيع 2026",
    excerpt: "التسجيل مفتوح الآن لجميع معسكرات ربيع 2026. المقاعد محدودة - سجل مبكراً!",
    category: "إعلان",
    date: "8 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "📢",
    featured: false,
  },
  {
    id: 7,
    title: "مدارس أصيل تتوسع إلى جدة والدمام",
    excerpt: "برامج الشباب متاحة الآن في مدينتين جديدتين، مما يوصل تعليم التقنية إلى المزيد من المتعلمين الصغار.",
    category: "توسع",
    date: "5 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🏫",
    featured: false,
  },
  {
    id: 8,
    title: "إضافة مسارات تعلم جديدة إلى منصة سطر",
    excerpt: "10 مسارات تعلم جديدة تشمل DevOps وهندسة البيانات وإدارة المنتجات متاحة الآن مجاناً.",
    category: "منصة",
    date: "3 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "📚",
    featured: false,
  },
];

const categories = ["الكل", "شراكة", "فعالية", "برنامج", "إنجاز", "إعلان"];

export default function NewsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              ابقَ على اطلاع
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              الأخبار والفعاليات
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              آخر الإعلانات والشراكات والإنجازات والفعاليات من أكاديمية أصيل.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث في الأخبار..."
                className="pr-12 pl-4 py-6 bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-6 bg-slate-50 border-b sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "الكل" ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">القصص المميزة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {news
              .filter((item) => item.featured)
              .map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className="group block bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 bg-gradient-to-br from-primary to-blue-600 p-8 flex items-center justify-center">
                      <span className="text-7xl">{item.image}</span>
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary">{item.category}</Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">{item.excerpt}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {item.readTime}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* All News */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">جميع الأخبار</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news
              .filter((item) => !item.featured)
              .map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{item.image}</div>
                      <div className="flex-1">
                        <Badge variant="outline" className="text-xs mb-2">
                          {item.category}
                        </Badge>
                        <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                          <Link href={`/news/${item.id}`}>{item.title}</Link>
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              تحميل المزيد من الأخبار
              <ArrowLeft className="w-4 h-4 mr-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
