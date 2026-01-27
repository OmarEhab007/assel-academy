import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Target,
  Eye,
  Award,
  Users,
  Globe,
  BookOpen,
  Trophy,
  Lightbulb,
  MapPin,
} from "lucide-react";
import Link from "next/link";

const services = [
  { icon: GraduationCap, title: "المعسكرات التدريبية", description: "برامج تدريبية مكثفة" },
  { icon: BookOpen, title: "البرامج التعليمية", description: "تطوير مهني متقدم" },
  { icon: Globe, title: "التعلم الإلكتروني", description: "منصة دورات عبر الإنترنت" },
  { icon: Trophy, title: "المسابقات العالمية", description: "تحديات تقنية وهاكاثونات" },
  { icon: Users, title: "المجتمعات الرقمية", description: "التواصل والتعاون" },
  { icon: Lightbulb, title: "اللقاءات المعرفية", description: "ندوات بقيادة الخبراء" },
];

const achievements = [
  {
    title: "ITEX 2026",
    stats: "12 ميدالية ذهبية، 16 جائزة خاصة",
    description: "تقدير من المعرض الدولي للتكنولوجيا",
  },
  {
    title: "ITEX 2025",
    stats: "9 ذهبيات، 1 فضية، 11 جائزة خاصة",
    description: "عرض متميز للابتكار",
  },
  {
    title: "أولمبياد الروبوت العالمي 2025",
    stats: "الأول إقليمياً، التاسع عالمياً",
    description: "تميز في الروبوتات على المستوى العالمي",
  },
  {
    title: "تحدي Apple Swift",
    stats: "ضمن أفضل 3 متأهلين عالمياً",
    description: "تقدير في تطوير iOS",
  },
];

const stats = [
  { value: "+5,000", label: "متدرب لكل برنامج" },
  { value: "+1,000", label: "متعلم يومياً" },
  { value: "+50", label: "مدرب خبير" },
  { value: "أغسطس 2019", label: "تاريخ التأسيس" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              عن أكاديمية أصيل
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              الأكاديمية الرائدة في التقنية بالمملكة العربية السعودية
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              أول مؤسسة تعليمية في مجالات التقنية المتقدمة في المملكة العربية
              السعودية، تأسست في أغسطس 2019 لتحويل منظومة التقنية في المملكة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/bootcamps">استكشف البرامج</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
                <Link href="/contact">تواصل معنا</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">رسالتنا</h2>
              <p className="text-muted-foreground">
                تمكين الشباب السعودي والمهنيين بمهارات التقنية المتطورة من خلال
                برامج تعليمية عالمية المستوى، وإعدادهم للقيادة في الاقتصاد الرقمي
                العالمي والمساهمة في تحقيق رؤية المملكة 2030.
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">رؤيتنا</h2>
              <p className="text-muted-foreground">
                أن نكون الأكاديمية التقنية الرائدة في الشرق الأوسط، معترف بها
                عالمياً لإنتاج قادة مبتكرين يقودون التقدم التكنولوجي والنمو
                الاقتصادي في المملكة العربية السعودية وخارجها.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              ما نقدمه
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              خدماتنا
            </h2>
            <p className="text-lg text-muted-foreground">
              خدمات تعليم وتدريب تقنية شاملة مصممة لتلبية احتياجات المتعلمين
              في كل مرحلة.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              الإنجازات
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              إنجازاتنا
            </h2>
            <p className="text-lg text-muted-foreground">
              يتفوق طلابنا وخريجونا باستمرار في المسابقات العالمية ويحصلون على
              اعتراف دولي.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-primary/5 to-blue-500/5 rounded-xl p-6 border border-primary/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      {achievement.title}
                    </h3>
                    <p className="text-primary font-medium mb-2">
                      {achievement.stats}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                زرنا
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                موقعنا
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                تقع أكاديمية أصيل في مرفق تعليمي متميز في الرياض، توفر بيئات
                تعليمية حديثة لطلابنا.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="font-semibold">الحرم الرئيسي</div>
                    <div className="text-muted-foreground">
                      جامعة الأميرة نورة بنت عبدالرحمن
                      <br />
                      الرياض 13415، المملكة العربية السعودية
                    </div>
                  </div>
                </div>
              </div>
              <Button className="mt-6" asChild>
                <Link href="/contact">احصل على الاتجاهات</Link>
              </Button>
            </div>
            <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">هل أنت مستعد للبدء؟</h3>
              <p className="text-white/80 mb-6">
                انضم إلى آلاف المتعلمين الذين حولوا مسيرتهم المهنية مع أكاديمية
                أصيل. تصفح برامجنا واتخذ الخطوة الأولى نحو مستقبلك في التقنية.
              </p>
              <Button variant="secondary" asChild>
                <Link href="/bootcamps">تصفح البرامج</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
