"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowLeft, Building2, GraduationCap } from "lucide-react";
import { SiApple, SiAmazonwebservices } from "react-icons/si";
import { IconType } from "react-icons";
import { LucideIcon } from "lucide-react";

type NewsIcon = IconType | LucideIcon;

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  icon: NewsIcon;
  iconColor: string;
  iconBg: string;
}

const news: NewsItem[] = [
  {
    id: 1,
    title: "إطلاق برنامج Apple Developer Academy بالشراكة مع أكاديمية أصيل",
    excerpt:
      "تعاون استراتيجي جديد لتأهيل المطورين السعوديين في مجال تطوير تطبيقات iOS",
    date: "2024-01-15",
    category: "شراكات",
    icon: SiApple,
    iconColor: "#000000",
    iconBg: "bg-gray-100",
  },
  {
    id: 2,
    title: "افتتاح مركز الاختبارات الدولية في الرياض",
    excerpt:
      "مركز معتمد لتقديم اختبارات الشهادات المهنية العالمية في مجال التقنية",
    date: "2024-01-10",
    category: "أخبار",
    icon: Building2,
    iconColor: "#7C3AED",
    iconBg: "bg-purple-100",
  },
  {
    id: 3,
    title: "تخريج الدفعة الأولى من معسكر الحوسبة السحابية",
    excerpt: "150 خريجاً وخريجة يحصلون على شهادات AWS المعتمدة",
    date: "2024-01-05",
    category: "تخريج",
    icon: GraduationCap,
    iconColor: "#16A34A",
    iconBg: "bg-green-100",
  },
  {
    id: 4,
    title: "شراكة جديدة مع AWS لتقديم برامج الذكاء الاصطناعي",
    excerpt:
      "برامج تدريبية متقدمة في AWS AI و Machine Learning",
    date: "2024-01-01",
    category: "شراكات",
    icon: SiAmazonwebservices,
    iconColor: "#FF9900",
    iconBg: "bg-orange-100",
  },
];

const categoryColors: Record<string, string> = {
  شراكات: "bg-blue-100 text-blue-700",
  أخبار: "bg-purple-100 text-purple-700",
  تخريج: "bg-green-100 text-green-700",
};

export function NewsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">آخر الأخبار</h2>
            <p className="text-muted-foreground">
              تابع آخر أخبار الأكاديمية والفعاليات
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/news">
              جميع الأخبار
              <ArrowLeft className="w-4 h-4 mr-2 rtl-flip" />
            </Link>
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link key={item.id} href={`/news/${item.id}`}>
                <Card className="group card-hover border-0 shadow-soft h-full overflow-hidden">
                  <CardContent className="p-0">
                    {/* Image */}
                    <div className={`h-40 ${item.iconBg} flex items-center justify-center`}>
                      <IconComponent
                        className="w-16 h-16 group-hover:scale-110 transition-transform"
                        style={{ color: item.iconColor }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <Badge
                          className={`${
                            categoryColors[item.category] || "bg-gray-100"
                          } font-normal`}
                        >
                          {item.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span suppressHydrationWarning>
                            {new Date(item.date).toLocaleDateString("ar-SA")}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default NewsSection;
