"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Award,
  Clock,
  TrendingUp,
  Calendar,
  Play,
  CheckCircle,
  Trophy,
  Target,
  Zap,
  Star,
  Users,
  ArrowLeft,
} from "lucide-react";

// Mock user data
const mockUser = {
  name: "أحمد محمد",
  firstName: "أحمد",
};

// Mock dashboard data
const stats = [
  {
    title: "الدورات المسجلة",
    value: "8",
    icon: BookOpen,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    change: "+2 هذا الشهر",
  },
  {
    title: "الدورات المكتملة",
    value: "12",
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
    change: "+3 هذا الشهر",
  },
  {
    title: "الشهادات المكتسبة",
    value: "5",
    icon: Award,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    change: "+1 هذا الشهر",
  },
  {
    title: "ساعات التعلم",
    value: "124",
    icon: Clock,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    change: "+18 هذا الأسبوع",
  },
];

const inProgressCourses = [
  {
    id: 1,
    title: "تطوير تطبيقات الويب بـ React",
    instructor: "م. سارة أحمد",
    progress: 65,
    thumbnail: "/api/placeholder/400/200",
    category: "تطوير الويب",
    nextLesson: "الدرس 8: إدارة الحالة مع Redux",
    duration: "45 دقيقة",
  },
  {
    id: 2,
    title: "أساسيات الذكاء الاصطناعي",
    instructor: "د. محمد علي",
    progress: 40,
    thumbnail: "/api/placeholder/400/200",
    category: "الذكاء الاصطناعي",
    nextLesson: "الدرس 5: التعلم الآلي المُشرف",
    duration: "60 دقيقة",
  },
  {
    id: 3,
    title: "تصميم واجهات المستخدم",
    instructor: "أ. فاطمة حسن",
    progress: 80,
    thumbnail: "/api/placeholder/400/200",
    category: "تصميم UI/UX",
    nextLesson: "الدرس 12: Prototyping مع Figma",
    duration: "30 دقيقة",
  },
];

const upcomingSessions = [
  {
    id: 1,
    title: "ورشة عمل: بناء API مع Node.js",
    instructor: "م. خالد سعيد",
    date: "2026-01-28",
    time: "20:00",
    duration: "ساعتان",
    participants: 45,
    type: "ورشة عمل",
  },
  {
    id: 2,
    title: "جلسة أسئلة وأجوبة: مسار Full Stack",
    instructor: "د. ليلى محمود",
    date: "2026-01-30",
    time: "19:00",
    duration: "ساعة",
    participants: 120,
    type: "جلسة مباشرة",
  },
  {
    id: 3,
    title: "معسكر تطوير التطبيقات - اليوم الأول",
    instructor: "فريق أصيل التدريبي",
    date: "2026-02-01",
    time: "10:00",
    duration: "8 ساعات",
    participants: 30,
    type: "معسكر",
  },
];

const achievements = [
  {
    id: 1,
    title: "المبتدئ المتحمس",
    description: "أكمل 5 دورات",
    icon: Trophy,
    color: "bg-yellow-500",
    unlocked: true,
  },
  {
    id: 2,
    title: "متعلم مستمر",
    description: "سجل 7 أيام متتالية",
    icon: Zap,
    color: "bg-purple-500",
    unlocked: true,
  },
  {
    id: 3,
    title: "خبير React",
    description: "أكمل مسار React كاملاً",
    icon: Star,
    color: "bg-blue-500",
    unlocked: true,
  },
  {
    id: 4,
    title: "القائد",
    description: "ساعد 10 طلاب",
    icon: Users,
    color: "bg-green-500",
    unlocked: false,
  },
];

const recentActivity = [
  {
    id: 1,
    type: "completed",
    title: "أكملت درس 'Components في React'",
    course: "تطوير تطبيقات الويب بـ React",
    time: "منذ ساعتين",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    id: 2,
    type: "certificate",
    title: "حصلت على شهادة إتمام",
    course: "أساسيات JavaScript",
    time: "منذ يوم",
    icon: Award,
    color: "text-purple-600",
  },
  {
    id: 3,
    type: "enrolled",
    title: "تم التسجيل في دورة جديدة",
    course: "أساسيات الذكاء الاصطناعي",
    time: "منذ يومين",
    icon: BookOpen,
    color: "text-blue-600",
  },
  {
    id: 4,
    type: "achievement",
    title: "حصلت على شارة 'متعلم مستمر'",
    course: "سجل نشاط لمدة 7 أيام متتالية",
    time: "منذ 3 أيام",
    icon: Trophy,
    color: "text-yellow-600",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white shadow-purple-lg">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              مرحباً بعودتك، {mockUser.firstName}!
            </h1>
            <p className="text-purple-100 text-lg">
              استمر في رحلتك التعليمية وحقق أهدافك
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow border-purple-100">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground mb-2">{stat.title}</p>
                <p className="text-xs text-green-600 font-medium">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Continue Learning Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">تابع التعلم</h2>
            <p className="text-muted-foreground mt-1">
              أكمل الدورات التي بدأتها
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard/courses">
              عرض الكل
              <ArrowLeft className="w-4 h-4 mr-2" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {inProgressCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-all border-purple-100 group">
              <div className="relative h-48 bg-gradient-to-br from-purple-100 to-purple-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-16 h-16 text-purple-600 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
                <Badge className="absolute top-4 right-4 bg-white/90 text-purple-700">
                  {course.category}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
                <CardDescription>{course.instructor}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">التقدم</span>
                    <span className="font-semibold text-purple-600">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
                <div className="pt-2 border-t">
                  <p className="text-sm font-medium mb-1">الدرس التالي:</p>
                  <p className="text-sm text-muted-foreground mb-2">{course.nextLesson}</p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 ml-1" />
                    {course.duration}
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                  <Play className="w-4 h-4 ml-2" />
                  متابعة التعلم
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Sessions */}
        <Card className="lg:col-span-2 border-purple-100">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  الجلسات القادمة
                </CardTitle>
                <CardDescription className="mt-1">
                  لا تفوت ورش العمل والجلسات المباشرة
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingSessions.map((session) => (
              <div
                key={session.id}
                className="p-4 rounded-xl border border-purple-100 hover:bg-purple-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {session.type}
                      </Badge>
                    </div>
                    <h4 className="font-semibold mb-1">{session.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {session.instructor}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span suppressHydrationWarning>
                          {new Date(session.date).toLocaleDateString('ar-SA', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {session.time} • {session.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {session.participants} مشارك
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    التفاصيل
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements & Recent Activity */}
        <div className="space-y-6">
          {/* Achievements */}
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                الإنجازات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={achievement.id}
                      className={`
                        relative p-3 rounded-xl border-2 text-center transition-all
                        ${achievement.unlocked
                          ? 'border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-sm'
                          : 'border-gray-200 bg-gray-50 opacity-60'
                        }
                      `}
                    >
                      <div className={`
                        w-12 h-12 rounded-full ${achievement.color} flex items-center justify-center mx-auto mb-2
                        ${achievement.unlocked ? 'shadow-lg' : 'grayscale'}
                      `}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-xs font-semibold mb-1">{achievement.title}</p>
                      <p className="text-[10px] text-muted-foreground">{achievement.description}</p>
                    </div>
                  );
                })}
              </div>
              <Button asChild variant="outline" className="w-full mt-4" size="sm">
                <Link href="/dashboard/achievements">
                  عرض جميع الإنجازات
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-600" />
                النشاط الأخير
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-4 h-4 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {activity.course}
                        </p>
                        <p className="text-xs text-purple-600 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
