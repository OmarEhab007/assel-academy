"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Calendar, ArrowLeft, MapPin } from "lucide-react";
import { SiApple, SiAmazonwebservices, SiMeta } from "react-icons/si";
import { IconType } from "react-icons";

interface Bootcamp {
  id: number;
  title: string;
  description: string;
  partner: string;
  partnerIcon: IconType;
  partnerColor: string;
  duration: string;
  seats: string;
  deadline: string;
  location: string;
  tags: string[];
  urgent: boolean;
}

const upcomingBootcamps: Bootcamp[] = [
  {
    id: 1,
    title: "معسكر تطوير تطبيقات iOS",
    description: "تعلم بناء تطبيقات iOS باستخدام Swift و SwiftUI",
    partner: "Apple",
    partnerIcon: SiApple,
    partnerColor: "#000000",
    duration: "12 أسبوع",
    seats: "30 مقعد",
    deadline: "ينتهي التسجيل خلال 3 أيام",
    location: "الرياض",
    tags: ["iOS", "Swift", "SwiftUI"],
    urgent: true,
  },
  {
    id: 2,
    title: "معسكر الحوسبة السحابية",
    description: "احترف خدمات AWS السحابية والحصول على شهادة معتمدة",
    partner: "AWS",
    partnerIcon: SiAmazonwebservices,
    partnerColor: "#FF9900",
    duration: "8 أسابيع",
    seats: "50 مقعد",
    deadline: "ينتهي التسجيل خلال 5 أيام",
    location: "عن بعد",
    tags: ["AWS", "Cloud", "DevOps"],
    urgent: true,
  },
  {
    id: 3,
    title: "معسكر تطوير الميتافيرس",
    description: "بناء تجارب الواقع الافتراضي والمعزز",
    partner: "Meta",
    partnerIcon: SiMeta,
    partnerColor: "#0081FB",
    duration: "10 أسابيع",
    seats: "25 مقعد",
    deadline: "ينتهي التسجيل خلال 7 أيام",
    location: "جدة",
    tags: ["VR", "AR", "Unity"],
    urgent: false,
  },
];

export function UpcomingBootcampsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">ينتهي التسجيل قريباً</h2>
            <p className="text-muted-foreground">
              سارع بالتسجيل قبل انتهاء الموعد
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/bootcamps">
              عرض الكل
              <ArrowLeft className="w-4 h-4 mr-2 rtl-flip" />
            </Link>
          </Button>
        </div>

        {/* Bootcamps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingBootcamps.map((bootcamp) => (
            <Card
              key={bootcamp.id}
              className="group card-hover border-0 shadow-soft overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Header with Partner */}
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <bootcamp.partnerIcon
                      className="w-6 h-6"
                      style={{ color: bootcamp.partnerColor }}
                    />
                    <span className="font-medium text-sm">
                      {bootcamp.partner}
                    </span>
                  </div>
                  {bootcamp.urgent && (
                    <Badge variant="destructive" className="text-xs">
                      <Clock className="w-3 h-3 ml-1" />
                      عاجل
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                    {bootcamp.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {bootcamp.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {bootcamp.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Info */}
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{bootcamp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{bootcamp.seats}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{bootcamp.location}</span>
                    </div>
                  </div>

                  {/* Deadline */}
                  <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm font-medium text-center">
                    {bootcamp.deadline}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t">
                  <Button className="w-full gradient-primary" asChild>
                    <Link href={`/bootcamps/${bootcamp.id}`}>
                      سجل الآن
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default UpcomingBootcampsSection;
