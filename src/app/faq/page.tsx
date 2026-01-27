import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Phone, Mail } from "lucide-react";
import Link from "next/link";

const faqCategories = [
  {
    title: "أسئلة عامة",
    faqs: [
      {
        question: "ما هي أكاديمية أصيل؟",
        answer:
          "أكاديمية أصيل هي المؤسسة الرائدة في التعليم التقني في المملكة العربية السعودية، تقدم معسكرات تدريبية مهنية وبرامج تدريبية ودورات عبر الإنترنت بالشراكة مع قادة التقنية العالميين. نقدم تعليماً شاملاً في مجالات مثل تطوير البرمجيات والأمن السيبراني والحوسبة السحابية والذكاء الاصطناعي وتعلم الآلة وغيرها.",
      },
      {
        question: "أين تقع أكاديمية أصيل؟",
        answer:
          "يقع حرمنا الرئيسي في جامعة الأميرة نورة بنت عبدالرحمن في الرياض، المملكة العربية السعودية. كما نقدم برامج عن بعد وهجينة للطلاب الذين لا يستطيعون الحضور شخصياً.",
      },
      {
        question: "هل البرامج متاحة بالإنجليزية والعربية؟",
        answer:
          "نعم! معظم برامجنا متاحة بالإنجليزية والعربية. بعض البرامج التقنية المتخصصة تكون بالإنجليزية بشكل أساسي لضمان قدرة الطلاب على العمل مع التقنيات والوثائق العالمية.",
      },
    ],
  },
  {
    title: "القبول والتسجيل",
    faqs: [
      {
        question: "ما هي متطلبات الانضمام للمعسكر؟",
        answer:
          "تختلف المتطلبات حسب البرنامج. معظم معسكرات المبتدئين لا تتطلب خبرة سابقة - فقط الحافز والالتزام. البرامج المتوسطة والمتقدمة قد تتطلب معرفة أساسية بالبرمجة أو مهارات تقنية محددة. راجع صفحة كل معسكر للتفاصيل.",
      },
      {
        question: "كيف أتقدم للبرنامج؟",
        answer:
          "التقديم سهل! تصفح برامجنا، اختر البرنامج الذي يهمك، وانقر على 'سجل الآن'. أنشئ حساباً، أكمل نموذج التقديم، وفي بعض الحالات أكمل التقييم. سيرشدك فريق القبول في كل خطوة.",
      },
      {
        question: "هل يوجد حد عمري للتسجيل؟",
        answer:
          "معظم برامجنا مفتوحة لمن هم 18 عاماً فأكثر. لدينا أيضاً برامج متخصصة للشباب (مدارس أصيل) للطلاب من 12-17 عاماً. لا يوجد حد أقصى للعمر - نرحب بالمتعلمين من جميع الأعمار!",
      },
      {
        question: "هل يمكن للطلاب الدوليين التقديم؟",
        answer:
          "نعم! يمكن للطلاب الدوليين التقديم لبرامجنا عن بعد. للبرامج الحضورية، ستحتاج للتأشيرة المناسبة. تواصل مع فريق القبول للمتطلبات المحددة.",
      },
    ],
  },
  {
    title: "البرامج والمناهج",
    faqs: [
      {
        question: "ما هي مدة المعسكرات؟",
        answer:
          "تتراوح مدة معسكراتنا من 8 أسابيع إلى 9 أشهر، حسب شدة البرنامج والموضوع. البرامج القصيرة تركز على مهارات محددة، بينما المعسكرات الطويلة توفر تدريباً شاملاً للاستعداد الوظيفي.",
      },
      {
        question: "هل البرامج عبر الإنترنت أم حضورية؟",
        answer:
          "نقدم خيارات تعلم مرنة! البرامج متاحة بثلاثة أنماط: عبر الإنترنت بالكامل (عن بعد)، حضورية بالكامل في حرم الرياض، أو هجينة (مزيج من الاثنين). يمكنك تصفية البرامج حسب طريقة التقديم في صفحة المعسكرات.",
      },
      {
        question: "ما هو الوقت المطلوب؟",
        answer:
          "المعسكرات بدوام كامل تتطلب عادة 40-50 ساعة أسبوعياً، شاملة الجلسات المباشرة والدراسة الذاتية والعمل على المشاريع. البرامج بدوام جزئي مصممة لـ 15-20 ساعة أسبوعياً، مناسبة للمهنيين العاملين.",
      },
      {
        question: "هل أحصل على شهادة عند الإتمام؟",
        answer:
          "نعم! جميع الخريجين يحصلون على شهادة رسمية من أكاديمية أصيل. العديد من البرامج تشمل أيضاً شهادات معترف بها في الصناعة من شركاء مثل AWS و Microsoft و Google وغيرهم.",
      },
    ],
  },
  {
    title: "الرسوم والدعم المالي",
    faqs: [
      {
        question: "هل الدورات مجانية؟",
        answer:
          "العديد من دوراتنا عبر الإنترنت على منصة سطر مجانية تماماً. المعسكرات والبرامج المكثفة قد يكون لها رسوم، لكننا نقدم منحاً وخطط دفع وخيارات رعاية من أصحاب العمل. الكثير من البرامج ممولة بالكامل من خلال المبادرات الحكومية.",
      },
      {
        question: "هل تتوفر منح دراسية؟",
        answer:
          "نعم! نقدم منحاً متنوعة وبرامج مساعدة مالية. العديد من معسكراتنا ممولة بالكامل من خلال الشراكات الحكومية. تواصل مع فريق القبول للتعرف على الفرص الحالية.",
      },
      {
        question: "هل تقدمون خطط دفع؟",
        answer:
          "نعم، للبرامج المدفوعة نقدم خطط دفع مرنة. يمكنك توزيع المدفوعات على مدة البرنامج. تواصل مع فريق المالية للخيارات المحددة.",
      },
    ],
  },
  {
    title: "الدعم الوظيفي",
    faqs: [
      {
        question: "ما هو معدل التوظيف للخريجين؟",
        answer:
          "يتمتع خريجونا بمعدل توظيف 80% خلال 3 أشهر من الإتمام. نقدم دعماً وظيفياً شاملاً يشمل بناء السيرة الذاتية والتحضير للمقابلات والربط مع شبكة شركائنا التي تضم أكثر من 60 شريك توظيف.",
      },
      {
        question: "هل تساعدون في التوظيف؟",
        answer:
          "نعم! يعمل فريق الخدمات المهنية بشكل وثيق مع الطلاب طوال رحلتهم. نقدم مراجعة السيرة الذاتية والتدريب على المقابلات وتطوير الملف الشخصي والربط المباشر مع شركاء التوظيف الذين يوظفون خريجينا بشكل نشط.",
      },
      {
        question: "هل يمكنني العمل أثناء الدراسة؟",
        answer:
          "برامج الدوام الجزئي مصممة لاستيعاب المهنيين العاملين. المعسكرات بدوام كامل مكثفة وقد يكون من الصعب الجمع بينها وبين العمل بدوام كامل، لكن بعض الطلاب ينجحون في الجمع مع وظائف بدوام جزئي.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              مركز المساعدة
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              الأسئلة الشائعة
            </h1>
            <p className="text-xl text-gray-300">
              اعثر على إجابات للأسئلة الشائعة حول برامجنا والقبول
              والدعم الوظيفي.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="mb-12">
                <h2 className="text-2xl font-bold mb-6">{category.title}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`${catIndex}-${index}`}>
                      <AccordionTrigger className="text-right hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">
              لا تزال لديك أسئلة؟
            </h2>
            <p className="text-lg text-muted-foreground">
              فريق الدعم لدينا هنا للمساعدة. تواصل معنا عبر أي من هذه
              القنوات.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">المحادثة المباشرة</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  تحدث مع فريق الدعم في الوقت الفعلي
                </p>
                <Button variant="outline">ابدأ المحادثة</Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">الدعم عبر البريد</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  احصل على رد خلال 24 ساعة
                </p>
                <Button variant="outline" asChild>
                  <a href="mailto:support@aseel.edu.sa">أرسل بريداً</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">الدعم الهاتفي</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  الأحد-الخميس، 8ص-5م
                </p>
                <Button variant="outline" asChild>
                  <a href="tel:+966111234567">اتصل الآن</a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/contact">تواصل معنا</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
