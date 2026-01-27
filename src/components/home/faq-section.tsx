"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, ArrowLeft, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "ما هي متطلبات الانضمام للمعسكرات؟",
    answer:
      "تختلف المتطلبات حسب البرنامج. معظم معسكراتنا للمبتدئين لا تتطلب خبرة سابقة - فقط الدافع والالتزام. البرامج المتوسطة والمتقدمة قد تتطلب معرفة أساسية بالبرمجة أو مهارات تقنية محددة. راجع صفحة كل معسكر للاطلاع على المتطلبات التفصيلية.",
  },
  {
    question: "هل البرامج متاحة عن بعد أو حضورياً؟",
    answer:
      "نقدم خيارات تعليمية مرنة! العديد من معسكراتنا متاحة بصيغة هجينة (مزيج من التعلم عن بعد والحضوري)، أو عن بعد بالكامل، أو حضورياً بالكامل في مقرنا بالرياض. يمكنك تصفية البرامج حسب طريقة التقديم في صفحة المعسكرات.",
  },
  {
    question: "هل أحصل على شهادة عند إتمام البرنامج؟",
    answer:
      "نعم! جميع الخريجين يحصلون على شهادة رسمية من أكاديمية أصيل. العديد من برامجنا تتضمن أيضاً شهادات معتمدة من شركائنا مثل AWS و Microsoft و Google وغيرها. هذه الشهادات معترف بها عالمياً من قبل أصحاب العمل.",
  },
  {
    question: "ما هي نسبة التوظيف للخريجين؟",
    answer:
      "يتمتع خريجونا بنسبة توظيف 80% خلال 3 أشهر من التخرج. نقدم دعماً مهنياً يشمل بناء السيرة الذاتية، والتحضير للمقابلات، والتواصل مع شبكة تضم أكثر من 60 شريك توظيف. فريق الخدمات المهنية يعمل بشكل وثيق مع المتدربين طوال رحلتهم.",
  },
  {
    question: "هل الدورات مجانية؟",
    answer:
      "العديد من دوراتنا على منصة سطر مجانية تماماً. المعسكرات والبرامج المكثفة قد تكون برسوم، لكننا نقدم منحاً دراسية وخطط سداد وخيارات برعاية أصحاب العمل. راجع صفحات البرامج الفردية للاطلاع على تفاصيل الأسعار أو تواصل معنا للاستفسار عن المساعدة المالية.",
  },
  {
    question: "كيف أتقدم للمعسكرات والبرامج؟",
    answer:
      "التقديم سهل! تصفح برامجنا، اختر البرنامج الذي يناسبك، وانقر على 'سجل الآن'. ستحتاج لإنشاء حساب، وإكمال نموذج التقديم، وفي بعض الحالات إتمام اختبار تقييمي. فريق القبول سيرشدك خلال كل خطوة.",
  },
];

export function FaqSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Right Content (appears first in RTL) */}
          <div className="lg:sticky lg:top-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              إجابات على الأسئلة الأكثر شيوعاً حول برامجنا والقبول والدعم المهني.
              لم تجد إجابتك؟ تواصل مع فريقنا.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gradient-primary" asChild>
                <Link href="/faq">
                  جميع الأسئلة
                  <ArrowLeft className="w-5 h-5 mr-2 rtl-flip" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">
                  <MessageCircle className="w-5 h-5 ml-2" />
                  تواصل معنا
                </Link>
              </Button>
            </div>

            {/* Support Card */}
            <div className="mt-8 p-6 bg-muted/50 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">تحتاج مساعدة إضافية؟</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    فريق الدعم متاح على مدار الساعة لمساعدتك في أي استفسار.
                  </p>
                  <p className="text-sm">
                    <strong>البريد:</strong> support@assel.edu.sa
                    <br />
                    <strong>الهاتف:</strong> 4567 123 11 966+
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="bg-muted/30 rounded-3xl p-6 md:p-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border/50"
                >
                  <AccordionTrigger className="text-right hover:text-primary py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
