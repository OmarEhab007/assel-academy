import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Video,
  ArrowLeft,
  Search,
  Globe,
} from "lucide-react";
import { Input } from "@/components/ui/input";

const upcomingEvents = [
  {
    id: 1,
    title: "ورشة عمل: بناء تطبيقات React متقدمة",
    category: "ورشة عمل",
    date: "15 فبراير 2026",
    time: "6:00 م - 9:00 م",
    location: "مقر أصيل، الرياض",
    type: "حضوري",
    capacity: 30,
    registered: 22,
    description: "تعلم أفضل الممارسات لبناء تطبيقات React قابلة للتوسع باستخدام TypeScript و Redux Toolkit.",
    instructor: "أحمد العتيبي - مهندس أول في أرامكو",
    price: "مجاناً",
    featured: true,
  },
  {
    id: 2,
    title: "هاكاثون الذكاء الاصطناعي 2026",
    category: "هاكاثون",
    date: "22-23 فبراير 2026",
    time: "9:00 ص - يومين",
    location: "عبر الإنترنت",
    type: "عن بعد",
    capacity: 500,
    registered: 387,
    description: "تحدي عالمي لمدة 48 ساعة لبناء حلول ذكاء اصطناعي مبتكرة. جوائز بقيمة 100,000 ريال!",
    instructor: "فريق أصيل",
    price: "مجاناً",
    featured: true,
  },
  {
    id: 3,
    title: "ندوة: مستقبل الأمن السيبراني في المملكة",
    category: "ندوة",
    date: "28 فبراير 2026",
    time: "7:00 م - 8:30 م",
    location: "عبر الإنترنت",
    type: "عن بعد",
    capacity: 1000,
    registered: 645,
    description: "نقاش مع خبراء الصناعة حول التحديات والفرص في الأمن السيبراني.",
    instructor: "د. سارة الغامدي - خبيرة أمن سيبراني",
    price: "مجاناً",
    featured: false,
  },
  {
    id: 4,
    title: "معسكر تدريبي: أساسيات Python للمبتدئين",
    category: "معسكر",
    date: "3-5 مارس 2026",
    time: "6:00 م - 9:00 م",
    location: "مقر أصيل، جدة",
    type: "حضوري",
    capacity: 25,
    registered: 18,
    description: "ثلاثة أيام مكثفة لتعلم أساسيات البرمجة بلغة Python من الصفر.",
    instructor: "فاطمة النمري - مدربة Python",
    price: "500 ريال",
    featured: false,
  },
  {
    id: 5,
    title: "لقاء الخريجين: رحلة من أصيل إلى الشركات التقنية الكبرى",
    category: "لقاء",
    date: "10 مارس 2026",
    time: "6:30 م - 8:00 م",
    location: "مقر أصيل، الرياض",
    type: "حضوري",
    capacity: 100,
    registered: 73,
    description: "استمع لتجارب خريجينا الذين يعملون الآن في Google و Amazon و Microsoft.",
    instructor: "خريجو أصيل",
    price: "مجاناً",
    featured: false,
  },
  {
    id: 6,
    title: "ورشة عمل: تصميم تجربة المستخدم (UX)",
    category: "ورشة عمل",
    date: "17 مارس 2026",
    time: "5:00 م - 8:00 م",
    location: "عبر الإنترنت",
    type: "عن بعد",
    capacity: 50,
    registered: 31,
    description: "تعلم مبادئ تصميم تجربة المستخدم وكيفية إنشاء واجهات سهلة الاستخدام.",
    instructor: "نورة الشهري - مصممة UX في STC",
    price: "مجاناً",
    featured: false,
  },
  {
    id: 7,
    title: "مسابقة البرمجة السريعة",
    category: "مسابقة",
    date: "24 مارس 2026",
    time: "2:00 م - 6:00 م",
    location: "عبر الإنترنت",
    type: "عن بعد",
    capacity: 200,
    registered: 156,
    description: "اختبر مهاراتك في حل المشكلات البرمجية وتنافس مع أفضل المبرمجين.",
    instructor: "فريق أصيل",
    price: "مجاناً",
    featured: false,
  },
  {
    id: 8,
    title: "ندوة: DevOps وثقافة الابتكار",
    category: "ندوة",
    date: "31 مارس 2026",
    time: "7:00 م - 8:30 م",
    location: "عبر الإنترنت",
    type: "عن بعد",
    capacity: 500,
    registered: 289,
    description: "استكشف كيف تحول ممارسات DevOps طريقة عمل فرق التطوير.",
    instructor: "خالد الدوسري - مهندس DevOps في Careem",
    price: "مجاناً",
    featured: false,
  },
];

const pastEvents = [
  {
    title: "هاكاثون عالمي 2025",
    date: "ديسمبر 2025",
    participants: "50,000+ مشارك",
    image: "🏆",
  },
  {
    title: "قمة الذكاء الاصطناعي",
    date: "نوفمبر 2025",
    participants: "3,000+ مشارك",
    image: "🤖",
  },
  {
    title: "أسبوع الأمن السيبراني",
    date: "أكتوبر 2025",
    participants: "5,000+ مشارك",
    image: "🔒",
  },
  {
    title: "معرض مشاريع الخريجين",
    date: "سبتمبر 2025",
    participants: "1,200+ زائر",
    image: "🎓",
  },
];

const categories = [
  "الكل",
  "ورشة عمل",
  "ندوة",
  "هاكاثون",
  "معسكر",
  "لقاء",
  "مسابقة",
];

export default function EventsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              الفعاليات والتجمعات
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              فعالياتنا
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              انضم إلى ورش العمل والندوات والهاكاثونات وفعاليات التواصل.
              تعلم مهارات جديدة، وتواصل مع محترفين، واكتشف فرصاً جديدة.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="ابحث عن فعالية..."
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

      {/* Featured Events */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">الفعاليات المميزة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents
              .filter((event) => event.featured)
              .map((event) => (
                <Card
                  key={event.id}
                  className="hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <Badge variant="secondary">{event.category}</Badge>
                      <Badge variant="outline" className="gap-1">
                        {event.type === "حضوري" ? (
                          <MapPin className="w-3 h-3" />
                        ) : (
                          <Video className="w-3 h-3" />
                        )}
                        {event.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{event.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>
                          {event.registered} / {event.capacity} مسجل
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <div className="text-sm text-muted-foreground">المدرب</div>
                        <div className="font-medium text-sm">{event.instructor}</div>
                      </div>
                      <Button>
                        سجل الآن
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* All Upcoming Events */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">الفعاليات القادمة</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents
              .filter((event) => !event.featured)
              .map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {event.category}
                      </Badge>
                      <Badge
                        variant={event.type === "حضوري" ? "default" : "secondary"}
                        className="text-xs gap-1"
                      >
                        {event.type === "حضوري" ? (
                          <MapPin className="w-3 h-3" />
                        ) : (
                          <Video className="w-3 h-3" />
                        )}
                        {event.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">
                      {event.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-1 mb-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        <span>
                          {event.registered}/{event.capacity}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-lg font-bold text-primary">
                        {event.price}
                      </div>
                      <Button size="sm">
                        سجل الآن
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الفعاليات السابقة
            </h2>
            <p className="text-lg text-muted-foreground">
              نظرة على بعض أبرز فعالياتنا الناجحة في 2025.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pastEvents.map((event, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-6xl mb-4">{event.image}</div>
                  <h3 className="font-bold mb-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                  <p className="text-sm font-medium text-primary">{event.participants}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Stats */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-sm text-white/70">فعالية سنوياً</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-sm text-white/70">مشارك</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-sm text-white/70">متحدث خبير</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-sm text-white/70">تقييم المشاركين</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center p-8">
            <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              لا تفوت أي فعالية
            </h2>
            <p className="text-muted-foreground mb-6">
              اشترك في نشرتنا البريدية لتصلك إشعارات بالفعاليات الجديدة والعروض الحصرية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1"
              />
              <Button>
                اشترك الآن
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
