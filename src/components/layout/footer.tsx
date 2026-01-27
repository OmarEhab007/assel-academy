"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import {
  SiFacebook,
  SiX,
  SiLinkedin,
  SiYoutube,
  SiInstagram,
  SiApple,
  SiAmazonwebservices,
  SiGoogle,
  SiMeta,
  SiOracle,
  SiCisco,
} from "react-icons/si";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  academy: [
    { label: "عن الأكاديمية", href: "/about" },
    { label: "الاعتمادات", href: "/accreditations" },
    { label: "الشراكات", href: "/partnerships" },
    { label: "الوظائف", href: "/careers" },
    { label: "الأخبار والفعاليات", href: "/news" },
  ],
  programs: [
    { label: "المعسكرات", href: "/bootcamps" },
    { label: "البرامج", href: "/programs" },
    { label: "اللقاءات", href: "/meetups" },
    { label: "مدارس أصيل", href: "/schools" },
  ],
  platforms: [
    { label: "منصة سطر", href: "/platforms/satr" },
    { label: "تحديات أصيل", href: "/platforms/challenges" },
    { label: "مكافآت الثغرات", href: "/platforms/bug-bounty" },
  ],
  support: [
    { label: "الأسئلة الشائعة", href: "/faq" },
    { label: "تواصل معنا", href: "/contact" },
    { label: "سياسة الخصوصية", href: "/privacy" },
    { label: "الشروط والأحكام", href: "/terms" },
  ],
};

const socialLinks = [
  { icon: SiX, href: "https://twitter.com", label: "X" },
  { icon: SiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
  { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: SiFacebook, href: "https://facebook.com", label: "Facebook" },
];

const partners = [
  { name: "Apple", icon: SiApple },
  { name: "AWS", icon: SiAmazonwebservices },
  { name: "Google", icon: SiGoogle },
  { name: "Meta", icon: SiMeta },
  { name: "Oracle", icon: SiOracle },
  { name: "Cisco", icon: SiCisco },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Logo size="lg" className="[&_span]:text-white" />
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              أكاديمية أصيل الرائدة في المملكة العربية السعودية، تقدم تعليماً عالمي
              المستوى في التقنيات المتقدمة من خلال المعسكرات والبرامج والشراكات مع
              الرواد العالميين في مجال التقنية.
            </p>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span>الرياض، المملكة العربية السعودية</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span dir="ltr">+966 11 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span>info@aseel.edu.sa</span>
              </div>
            </div>
          </div>

          {/* Academy Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">الأكاديمية</h4>
            <ul className="space-y-3">
              {footerLinks.academy.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">البرامج</h4>
            <ul className="space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-bold text-lg mb-4 mt-8">المنصات</h4>
            <ul className="space-y-3">
              {footerLinks.platforms.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">الدعم</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="font-bold text-lg mb-4">تابعنا</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} أكاديمية أصيل. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="/privacy" className="hover:text-primary transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>

      {/* Partner Logos */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-500 mb-6 text-sm">
            شركاؤنا العالميون
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                <partner.icon className="w-6 h-6" />
                <span className="font-medium">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
