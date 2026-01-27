"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Clock, ArrowLeft, Play } from "lucide-react";
import { SiPython, SiReact, SiOpenai } from "react-icons/si";
import { Shield } from "lucide-react";
import { IconType } from "react-icons";
import { LucideIcon } from "lucide-react";

type CourseIcon = IconType | LucideIcon;

interface Course {
  id: number;
  title: string;
  instructor: string;
  students: number;
  duration: string;
  level: string;
  icon: CourseIcon;
  iconColor: string;
  bgColor: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "أساسيات البرمجة بلغة Python",
    instructor: "أحمد العمري",
    students: 15420,
    duration: "8 ساعات",
    level: "مبتدئ",
    icon: SiPython,
    iconColor: "#3776AB",
    bgColor: "from-[#3776AB] to-[#FFD43B]",
  },
  {
    id: 2,
    title: "تطوير الواجهات باستخدام React",
    instructor: "سارة الحربي",
    students: 12350,
    duration: "12 ساعة",
    level: "متوسط",
    icon: SiReact,
    iconColor: "#61DAFB",
    bgColor: "from-[#61DAFB] to-[#20232A]",
  },
  {
    id: 3,
    title: "الذكاء الاصطناعي للمبتدئين",
    instructor: "محمد السعيد",
    students: 9870,
    duration: "10 ساعات",
    level: "مبتدئ",
    icon: SiOpenai,
    iconColor: "#412991",
    bgColor: "from-purple-500 to-purple-700",
  },
  {
    id: 4,
    title: "أمن المعلومات والاختراق الأخلاقي",
    instructor: "فهد الشهري",
    students: 8540,
    duration: "15 ساعة",
    level: "متقدم",
    icon: Shield,
    iconColor: "#EF4444",
    bgColor: "from-red-500 to-red-700",
  },
];

export function SatrSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center shadow-purple">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">منصة سطر</h2>
              <p className="text-muted-foreground">
                دورات مجانية في البرمجة والتقنية
              </p>
            </div>
          </div>
          <Button variant="outline" asChild>
            <Link href="/platforms/satr">
              استكشف جميع الدورات
              <ArrowLeft className="w-4 h-4 mr-2 rtl-flip" />
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-muted/50 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-gradient-primary">500+</div>
            <div className="text-sm text-muted-foreground">دورة تدريبية</div>
          </div>
          <div className="bg-muted/50 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-gradient-primary">2M+</div>
            <div className="text-sm text-muted-foreground">متدرب</div>
          </div>
          <div className="bg-muted/50 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-gradient-primary">150+</div>
            <div className="text-sm text-muted-foreground">مدرب</div>
          </div>
          <div className="bg-muted/50 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-gradient-primary">4.8</div>
            <div className="text-sm text-muted-foreground">تقييم المنصة</div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="group card-hover border-0 shadow-soft overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Course Header */}
                <div
                  className={`h-32 bg-gradient-to-br ${course.bgColor} flex items-center justify-center relative`}
                >
                  <course.icon className="w-16 h-16 text-white" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/20 text-white hover:bg-white/30">
                      {course.level}
                    </Badge>
                  </div>
                  <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-primary fill-primary" />
                    </div>
                  </button>
                </div>

                {/* Course Content */}
                <div className="p-4">
                  <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {course.instructor}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      <span>{course.students.toLocaleString("ar-SA")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SatrSection;
