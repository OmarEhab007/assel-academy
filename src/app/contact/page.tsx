"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Users,
  HelpCircle,
  ArrowLeft,
} from "lucide-react";

const locations = [
  {
    city: "الرياض",
    address: "حرم جامعة الأميرة نورة بنت عبدالرحمن",
    area: "حي النرجس",
    postal: "13415",
    phone: "+966 11 123 4567",
    email: "riyadh@aseel.edu.sa",
    mapUrl: "https://maps.google.com/?q=Princess+Nourah+University+Riyadh",
    isMain: true,
  },
  {
    city: "جدة",
    address: "طريق الملك عبدالله",
    area: "حي الروضة",
    postal: "23536",
    phone: "+966 12 234 5678",
    email: "jeddah@aseel.edu.sa",
    mapUrl: "https://maps.google.com/?q=Jeddah+Saudi+Arabia",
    isMain: false,
  },
  {
    city: "الدمام",
    address: "شارع الأمير محمد بن فهد",
    area: "حي الفيصلية",
    postal: "32274",
    phone: "+966 13 345 6789",
    email: "dammam@aseel.edu.sa",
    mapUrl: "https://maps.google.com/?q=Dammam+Saudi+Arabia",
    isMain: false,
  },
];

const contactInfo = [
  {
    icon: MapPin,
    title: "زرنا",
    details: ["حرم جامعة الأميرة نورة", "الرياض 13415، المملكة العربية السعودية"],
  },
  {
    icon: Phone,
    title: "اتصل بنا",
    details: ["+966 11 123 4567", "+966 11 123 4568"],
  },
  {
    icon: Mail,
    title: "راسلنا",
    details: ["info@aseel.edu.sa", "support@aseel.edu.sa"],
  },
  {
    icon: Clock,
    title: "ساعات العمل",
    details: ["الأحد - الخميس: 8:00 ص - 5:00 م", "الجمعة - السبت: مغلق"],
  },
];

const departments = [
  {
    icon: Users,
    title: "القبول والتسجيل",
    email: "admissions@aseel.edu.sa",
    description: "أسئلة حول البرامج والتسجيل",
  },
  {
    icon: MessageCircle,
    title: "دعم الطلاب",
    email: "support@aseel.edu.sa",
    description: "مساعدة للطلاب الحاليين",
  },
  {
    icon: HelpCircle,
    title: "الاستفسارات العامة",
    email: "info@aseel.edu.sa",
    description: "أسئلة وملاحظات عامة",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              تواصل معنا
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              اتصل بنا
            </h1>
            <p className="text-xl text-gray-300">
              هل لديك أسئلة؟ نحن هنا للمساعدة. تواصل مع فريقنا
              وسنرد عليك في أقرب وقت ممكن.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center">
                <info.icon className="w-8 h-8 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-sm text-white/80">{detail}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      الاسم الكامل *
                    </label>
                    <Input
                      type="text"
                      placeholder="اسمك"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      البريد الإلكتروني *
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      رقم الجوال
                    </label>
                    <Input
                      type="tel"
                      placeholder="+966 5X XXX XXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      الموضوع *
                    </label>
                    <Input
                      type="text"
                      placeholder="كيف يمكننا مساعدتك؟"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    className="w-full min-h-[150px] px-3 py-2 border border-input rounded-md bg-transparent text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="أخبرنا المزيد عن استفسارك..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="w-4 h-4 ml-2" />
                  إرسال الرسالة
                </Button>
              </form>
            </div>

            {/* Departments */}
            <div>
              <h2 className="text-2xl font-bold mb-6">التواصل حسب القسم</h2>
              <div className="space-y-4 mb-8">
                {departments.map((dept, index) => (
                  <Card key={index}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <dept.icon className="w-5 h-5 text-primary" />
                        {dept.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        {dept.description}
                      </p>
                      <a
                        href={`mailto:${dept.email}`}
                        className="text-primary hover:underline"
                      >
                        {dept.email}
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-slate-100 rounded-xl h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    ستظهر الخريطة التفاعلية هنا
                  </p>
                  <Button variant="link" className="mt-2">
                    فتح في خرائط Google
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              مواقعنا
            </h2>
            <p className="text-lg text-muted-foreground">
              نحن موجودون في ثلاث مدن رئيسية في المملكة لخدمتك بشكل أفضل.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {locations.map((location, index) => (
              <Card key={index} className={location.isMain ? "ring-2 ring-primary" : ""}>
                <CardHeader>
                  {location.isMain && (
                    <Badge variant="default" className="w-fit mb-2">
                      المقر الرئيسي
                    </Badge>
                  )}
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {location.city}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="font-medium text-sm mb-1">{location.address}</div>
                    <div className="text-sm text-muted-foreground">
                      {location.area}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      الرمز البريدي: {location.postal}
                    </div>
                  </div>

                  <div className="pt-3 border-t space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <a href={`tel:${location.phone}`} className="hover:text-primary">
                        {location.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <a href={`mailto:${location.email}`} className="hover:text-primary">
                        {location.email}
                      </a>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-4"
                    asChild
                  >
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin className="w-4 h-4 ml-2" />
                      عرض على الخريطة
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              أسئلة شائعة
            </h2>
            <p className="text-lg text-muted-foreground">
              هل لديك سؤال؟ راجع الأسئلة الشائعة أو تواصل معنا مباشرة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  كيف يمكنني التسجيل في معسكر تدريبي؟
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  يمكنك التسجيل مباشرة من خلال صفحة المعسكرات التدريبية أو التواصل مع
                  فريق القبول عبر البريد الإلكتروني أو الهاتف.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  هل تقدمون خيارات تمويل أو تقسيط؟
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  نعم، نوفر خيارات تقسيط مرنة من خلال شركائنا الماليين. تواصل معنا
                  للمزيد من التفاصيل.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  ما هي متطلبات القبول في البرامج؟
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  المتطلبات تختلف حسب البرنامج. بشكل عام نطلب شهادة ثانوية أو
                  مؤهل معادل، واختبار تحديد مستوى للبرامج المتقدمة.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  هل الشهادات معتمدة دولياً؟
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  نعم، شهاداتنا معتمدة من شركائنا العالميين مثل AWS و Google و Apple
                  ومعترف بها في جميع أنحاء العالم.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              لم تجد إجابة لسؤالك؟
            </p>
            <Button size="lg" asChild>
              <Link href="/faq">
                عرض جميع الأسئلة الشائعة
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
