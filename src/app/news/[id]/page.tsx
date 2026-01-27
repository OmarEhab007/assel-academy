import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, Share2, User } from "lucide-react";
import Link from "next/link";

const newsArticles = [
  {
    id: 1,
    title: "أكاديمية أصيل تشارك مع كاسبرسكي للتدريب على الأمن السيبراني",
    excerpt: "شراكة جديدة تجلب برامج شهادات الأمن السيبراني عالمية المستوى إلى المملكة العربية السعودية.",
    category: "شراكة",
    date: "20 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🔒",
    author: "فريق أكاديمية أصيل",
    content: `
      يسعدنا الإعلان عن شراكتنا الاستراتيجية الجديدة مع كاسبرسكي، الشركة العالمية الرائدة في مجال الأمن السيبراني. تمثل هذه الشراكة خطوة مهمة في مسيرتنا لتوفير أفضل برامج التدريب التقني في المنطقة.

      من خلال هذه الشراكة، سيتمكن طلابنا من الحصول على:
      - شهادات معتمدة دولياً في الأمن السيبراني
      - تدريب عملي على أحدث أدوات وتقنيات الحماية
      - وصول حصري إلى موارد كاسبرسكي التعليمية
      - فرص تدريب ميداني مع خبراء الشركة

      تأتي هذه الشراكة في إطار التزامنا بتحقيق رؤية المملكة 2030 في بناء كوادر وطنية مؤهلة في مجال الأمن السيبراني، وهو المجال الذي يشهد طلباً متزايداً على المتخصصين المؤهلين.

      سيتم إطلاق أول برنامج مشترك في الربع الأول من عام 2026، ونتطلع إلى استقبال دفعة جديدة من المتدربين الطموحين.
    `,
  },
  {
    id: 2,
    title: "هاكاثون عالمي 2026: الأكبر على الإطلاق بمشاركة 50,000 مشارك",
    excerpt: "مشاركة قياسية في حدث الهاكاثون السنوي الذي يتضمن تحديات الذكاء الاصطناعي والاستدامة.",
    category: "فعالية",
    date: "18 يناير 2026",
    readTime: "4 دقائق للقراءة",
    image: "🏆",
    author: "فريق الفعاليات",
    content: `
      اختتمنا بنجاح أكبر هاكاثون عالمي في تاريخ أكاديمية أصيل، بمشاركة أكثر من 50,000 مبرمج ومطور من 120 دولة حول العالم.

      تميز الهاكاثون هذا العام بتحديات متنوعة تركزت على:
      - حلول الذكاء الاصطناعي للتنمية المستدامة
      - تطبيقات تقنية لمواجهة تحديات المناخ
      - ابتكارات في مجال الرعاية الصحية الذكية
      - حلول للمدن الذكية

      فاز بالمركز الأول فريق من المملكة العربية السعودية بمشروع مبتكر لإدارة الموارد المائية باستخدام الذكاء الاصطناعي، بينما حصل فريق من مصر على المركز الثاني بتطبيق لتحسين كفاءة الطاقة في المباني.

      نشكر جميع المشاركين والشركاء الذين ساهموا في إنجاح هذا الحدث الاستثنائي، ونتطلع لرؤيتكم في النسخة القادمة!
    `,
  },
  {
    id: 3,
    title: "إطلاق معسكر تدريبي جديد للذكاء الاصطناعي بالشراكة مع IBM",
    excerpt: "برنامج شامل لمدة 16 أسبوعاً يغطي تعلم الآلة والتعلم العميق وتطبيقات الذكاء الاصطناعي.",
    category: "برنامج",
    date: "15 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "🤖",
    author: "فريق البرامج",
    content: `
      تعلن أكاديمية أصيل عن إطلاق معسكر تدريبي متقدم جديد في مجال الذكاء الاصطناعي بالشراكة مع IBM، أحد رواد التقنية العالميين.

      يتضمن البرنامج:
      - تعلم الآلة وخوارزميات التنبؤ
      - الشبكات العصبية والتعلم العميق
      - معالجة اللغات الطبيعية
      - رؤية الحاسوب
      - أخلاقيات الذكاء الاصطناعي

      مدة البرنامج 16 أسبوعاً بنظام دوام كامل، مع مشاريع عملية حقيقية ومرشدين من خبراء IBM. سيحصل الخريجون على شهادة معتمدة من IBM في الذكاء الاصطناعي.

      التسجيل مفتوح الآن والأماكن محدودة. تبدأ الدفعة الأولى في مارس 2026.
    `,
  },
  {
    id: 4,
    title: "خريجو أصيل يفوزون بـ 12 ميدالية ذهبية في ITEX 2026",
    excerpt: "أداء متميز من خريجينا في المعرض الدولي للتقنية في ماليزيا.",
    category: "إنجاز",
    date: "12 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🥇",
    author: "فريق العلاقات العامة",
    content: `
      حقق خريجو أكاديمية أصيل إنجازاً استثنائياً في المعرض الدولي للاختراعات والابتكار التقني (ITEX 2026) المقام في كوالالمبور، ماليزيا.

      فاز فريقنا بـ 12 ميدالية ذهبية و 8 ميداليات فضية في مختلف فئات التقنية والابتكار. تضمنت المشاريع الفائزة:
      - تطبيق ذكي لإدارة المياه في الزراعة
      - نظام أمان إلكتروني متقدم للمنازل
      - منصة تعليمية تفاعلية بالذكاء الاصطناعي
      - حل مبتكر للطاقة المتجددة

      هذا الإنجاز يعكس التزامنا بتطوير مهارات الابتكار والإبداع لدى طلابنا، وقدرتهم على المنافسة على المستوى العالمي.

      نفخر بخريجينا ونتطلع إلى المزيد من النجاحات القادمة!
    `,
  },
  {
    id: 5,
    title: "شراكة EC-Council توسع برامج الاختراق الأخلاقي",
    excerpt: "شهادات جديدة تشمل CEH و CPENT متاحة الآن لمحترفي الأمن الطموحين.",
    category: "شراكة",
    date: "10 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "🛡️",
    author: "فريق الشراكات",
    content: `
      توسع أكاديمية أصيل شراكتها مع EC-Council لتقديم مجموعة شاملة من برامج الأمن السيبراني والاختراق الأخلاقي.

      البرامج الجديدة المتاحة:
      - Certified Ethical Hacker (CEH)
      - Certified Penetration Testing Professional (CPENT)
      - Computer Hacking Forensic Investigator (CHFI)
      - Certified Security Analyst (ECSA)

      تشمل جميع البرامج تدريباً عملياً مكثفاً في مختبرات الأمن السيبراني المتطورة، مع سيناريوهات واقعية وتحديات الاختراق الأخلاقي.

      مع الطلب المتزايد على متخصصي الأمن السيبراني في المنطقة، توفر هذه البرامج فرصاً مهنية استثنائية لخريجينا.
    `,
  },
  {
    id: 6,
    title: "التسجيل مفتوح الآن لمعسكرات ربيع 2026",
    excerpt: "التسجيل مفتوح الآن لجميع معسكرات ربيع 2026. المقاعد محدودة - سجل مبكراً!",
    category: "إعلان",
    date: "8 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "📢",
    author: "فريق القبول",
    content: `
      يسرنا الإعلان عن فتح باب التسجيل لمعسكرات ربيع 2026 في جميع التخصصات!

      المعسكرات المتاحة:
      - تطوير الويب الكامل
      - علوم البيانات والذكاء الاصطناعي
      - الأمن السيبراني
      - تطوير تطبيقات الجوال
      - DevOps وهندسة السحابة

      تبدأ المعسكرات في 1 مارس 2026 وتستمر لمدة 12-16 أسبوعاً حسب البرنامج. جميع المعسكرات تتضمن:
      - تدريب عملي مكثف
      - مشاريع حقيقية من الصناعة
      - إرشاد من خبراء المجال
      - دعم توظيف بعد التخرج

      عروض التسجيل المبكر متاحة حتى 31 يناير - وفر حتى 20٪!
    `,
  },
  {
    id: 7,
    title: "مدارس أصيل تتوسع إلى جدة والدمام",
    excerpt: "برامج الشباب متاحة الآن في مدينتين جديدتين، مما يوصل تعليم التقنية إلى المزيد من المتعلمين الصغار.",
    category: "توسع",
    date: "5 يناير 2026",
    readTime: "3 دقائق للقراءة",
    image: "🏫",
    author: "فريق التوسع",
    content: `
      تعلن أكاديمية أصيل عن افتتاح فرعين جديدين لمدارس أصيل للشباب في جدة والدمام، مما يوسع وصول برامجنا التعليمية عالية الجودة إلى المزيد من الطلاب الصغار في المملكة.

      المرافق الجديدة تشمل:
      - مختبرات حاسوب حديثة
      - مساحات للروبوتات والإلكترونيات
      - استوديوهات تطوير الألعاب
      - فصول دراسية تفاعلية ذكية

      البرامج المتاحة للأعمار 12-17:
      - أساسيات البرمجة
      - تطوير الألعاب
      - الروبوتات والإلكترونيات
      - الذكاء الاصطناعي للمبتكرين الصغار

      التسجيل مفتوح الآن للفصل الدراسي الربيعي. زوروا موقعنا للمزيد من المعلومات.
    `,
  },
  {
    id: 8,
    title: "إضافة مسارات تعلم جديدة إلى منصة سطر",
    excerpt: "10 مسارات تعلم جديدة تشمل DevOps وهندسة البيانات وإدارة المنتجات متاحة الآن مجاناً.",
    category: "منصة",
    date: "3 يناير 2026",
    readTime: "2 دقائق للقراءة",
    image: "📚",
    author: "فريق المنصة",
    content: `
      تواصل منصة سطر التعليمية المجانية نموها بإضافة 10 مسارات تعلم جديدة تغطي أحدث المهارات التقنية المطلوبة في سوق العمل.

      المسارات الجديدة:
      - DevOps والتكامل المستمر
      - هندسة البيانات الضخمة
      - إدارة المنتجات التقنية
      - تصميم تجربة المستخدم
      - أمن التطبيقات
      - Blockchain والعقود الذكية
      - تطوير Web3
      - الحوسبة السحابية المتقدمة
      - هندسة الذكاء الاصطناعي
      - تحليلات الأعمال

      كل مسار يتضمن:
      - دروس فيديو تفاعلية
      - تمارين عملية
      - مشاريع تطبيقية
      - اختبارات تقييمية
      - شهادة إتمام

      جميع المسارات متاحة مجاناً للجميع على منصة سطر!
    `,
  },
];

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = newsArticles.find((a) => a.id === parseInt(id)) || newsArticles[0];
  const relatedNews = newsArticles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              العودة إلى الأخبار
            </Link>
            <Badge variant="secondary" className="mb-4">
              {article.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-300">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-12">
              <div className="w-32 h-32 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center">
                <span className="text-7xl">{article.image}</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground mb-8">
                {article.excerpt}
              </p>
              <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
                {article.content}
              </div>
            </div>

            {/* Share */}
            <div className="flex items-center gap-4 mt-12 pt-8 border-t">
              <span className="font-medium">مشاركة المقال:</span>
              <Button variant="outline" size="icon">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related News */}
      {relatedNews.length > 0 && (
        <section className="py-12 bg-slate-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">أخبار ذات صلة</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedNews.map((item) => (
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
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
