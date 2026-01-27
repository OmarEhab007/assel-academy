"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, MapPin, Clock, Users } from "lucide-react";

const meetups = [
  {
    id: 1,
    title: "AI in Healthcare: Future Perspectives",
    speaker: "Dr. Sarah Ahmed",
    company: "Google Health",
    date: "Feb 15, 2026",
    time: "6:00 PM",
    location: "Assel Academy, Riyadh",
    type: "In-Person",
    attendees: 250,
    image: "🏥",
  },
  {
    id: 2,
    title: "Building Scalable Cloud Infrastructure",
    speaker: "Mohammed Al-Rashid",
    company: "AWS Solutions",
    date: "Feb 22, 2026",
    time: "7:00 PM",
    location: "Online (Zoom)",
    type: "Virtual",
    attendees: 500,
    image: "☁️",
  },
  {
    id: 3,
    title: "Cybersecurity Best Practices 2026",
    speaker: "Fatima Hassan",
    company: "CrowdStrike",
    date: "Mar 1, 2026",
    time: "5:30 PM",
    location: "Assel Academy, Riyadh",
    type: "Hybrid",
    attendees: 320,
    image: "🛡️",
  },
];

export function MeetupsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Badge variant="secondary" className="mb-4">
              Knowledge Sharing
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Upcoming Meetups & Seminars
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Enrichment seminars addressing modern technology topics through
              partnerships with leading organizations and industry experts.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/meetups">
              View All Events
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Meetups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {meetups.map((meetup) => (
            <div
              key={meetup.id}
              className="group bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-5xl">{meetup.image}</div>
                  <Badge
                    className={`${
                      meetup.type === "Virtual"
                        ? "bg-green-500"
                        : meetup.type === "In-Person"
                        ? "bg-blue-500"
                        : "bg-purple-500"
                    } text-white border-0`}
                  >
                    {meetup.type}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold">{meetup.title}</h3>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-lg font-bold text-primary">
                    {meetup.speaker.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{meetup.speaker}</div>
                    <div className="text-sm text-muted-foreground">
                      {meetup.company}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{meetup.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{meetup.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{meetup.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{meetup.attendees}+ registered</span>
                  </div>
                </div>

                <Button className="w-full mt-4" asChild>
                  <Link href={`/meetups/${meetup.id}`}>
                    Register Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MeetupsSection;
