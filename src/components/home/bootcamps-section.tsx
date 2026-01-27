"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Clock,
  Users,
  Calendar,
  Code,
  Brain,
  Shield,
  Cloud,
  Database,
  Smartphone,
} from "lucide-react";

const bootcamps = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description:
      "Master modern web technologies including React, Node.js, and databases. Build production-ready applications.",
    icon: Code,
    duration: "16 weeks",
    level: "Beginner",
    students: 1250,
    startDate: "March 2026",
    color: "bg-blue-500",
    tags: ["JavaScript", "React", "Node.js"],
  },
  {
    id: 2,
    title: "AI & Machine Learning",
    description:
      "Dive deep into artificial intelligence, neural networks, and machine learning with Python and TensorFlow.",
    icon: Brain,
    duration: "20 weeks",
    level: "Intermediate",
    students: 890,
    startDate: "April 2026",
    color: "bg-purple-500",
    tags: ["Python", "TensorFlow", "Deep Learning"],
  },
  {
    id: 3,
    title: "Cybersecurity Professional",
    description:
      "Learn ethical hacking, penetration testing, and security analysis to protect organizations from threats.",
    icon: Shield,
    duration: "14 weeks",
    level: "Intermediate",
    students: 720,
    startDate: "March 2026",
    color: "bg-green-500",
    tags: ["Security", "Networking", "Ethical Hacking"],
  },
  {
    id: 4,
    title: "Cloud Architecture (AWS)",
    description:
      "Become certified in AWS cloud services. Design and deploy scalable cloud infrastructure.",
    icon: Cloud,
    duration: "12 weeks",
    level: "Intermediate",
    students: 650,
    startDate: "February 2026",
    color: "bg-orange-500",
    tags: ["AWS", "DevOps", "Cloud Computing"],
  },
  {
    id: 5,
    title: "Data Science & Analytics",
    description:
      "Transform data into insights using Python, SQL, and visualization tools. Master statistical analysis.",
    icon: Database,
    duration: "18 weeks",
    level: "Beginner",
    students: 980,
    startDate: "March 2026",
    color: "bg-cyan-500",
    tags: ["Python", "SQL", "Analytics"],
  },
  {
    id: 6,
    title: "Mobile App Development",
    description:
      "Create cross-platform mobile apps using Flutter and React Native. Deploy to iOS and Android.",
    icon: Smartphone,
    duration: "14 weeks",
    level: "Intermediate",
    students: 540,
    startDate: "April 2026",
    color: "bg-pink-500",
    tags: ["Flutter", "React Native", "Mobile"],
  },
];

export function BootcampsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            Employment-Focused Training
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional Bootcamps
          </h2>
          <p className="text-lg text-muted-foreground">
            Intensive 1-9 month bootcamps designed to prepare you for the job
            market. Get certified and start your career in technology with
            hands-on, project-based learning.
          </p>
        </div>

        {/* Bootcamps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {bootcamps.map((bootcamp) => (
            <Card
              key={bootcamp.id}
              className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-14 h-14 ${bootcamp.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                  >
                    <bootcamp.icon className="w-7 h-7" />
                  </div>
                  <Badge variant="outline">{bootcamp.level}</Badge>
                </div>
                <h3 className="text-xl font-bold mt-4 group-hover:text-primary transition-colors">
                  {bootcamp.title}
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  {bootcamp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {bootcamp.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{bootcamp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{bootcamp.students}+ enrolled</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground col-span-2">
                    <Calendar className="w-4 h-4" />
                    <span>Starts: {bootcamp.startDate}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full group-hover:bg-primary" asChild>
                  <Link href={`/bootcamps/${bootcamp.id}`}>
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link href="/bootcamps">
              View All Bootcamps
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default BootcampsSection;
