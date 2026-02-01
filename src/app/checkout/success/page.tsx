"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle2,
  Download,
  Share2,
  Home,
  BookOpen,
  Calendar,
  Clock,
  Mail,
  ArrowLeft,
  Printer,
} from "lucide-react";

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [orderDate, setOrderDate] = useState("");

  useEffect(() => {
    // Generate random order ID
    setOrderId("ORD-" + Math.random().toString(36).substr(2, 9).toUpperCase());
    setOrderDate(new Date().toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }));
  }, []);

  // Mock order items (in real app, this would come from the order data)
  const orderItems = [
    {
      id: 1,
      type: "course",
      title: "تطوير تطبيقات الويب الحديثة باستخدام React",
      instructor: "أحمد المحمد",
      price: 450,
      image: "⚛️",
      level: "متوسط",
      duration: "8 أسابيع",
    },
    {
      id: 2,
      type: "bootcamp",
      title: "معسكر الذكاء الاصطناعي الشامل",
      instructor: "د. سارة العلي",
      price: 2500,
      image: "🤖",
      level: "متقدم",
      duration: "12 أسبوع",
      startDate: "2026-03-01",
    },
  ];

  const total = orderItems.reduce((sum, item) => sum + item.price, 0);

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: "طلبي من أكاديمية أصيل",
        text: "لقد قمت بالتسجيل في دورات ومعسكرات رائعة!",
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("تم نسخ الرابط إلى الحافظة");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            تم الطلب بنجاح!
          </h1>
          <p className="text-muted-foreground text-lg">
            شكراً لتسجيلك في أكاديمية أصيل. رسالة تأكيد تم إرسالها إلى بريدك الإلكتروني.
          </p>
        </div>

        {/* Order Details Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">تفاصيل الطلب</CardTitle>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Badge variant="outline">{orderId}</Badge>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {orderDate}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => window.print()}>
                  <Printer className="w-4 h-4 ml-2" />
                  طباعة
                </Button>
                <Button variant="outline" size="sm" onClick={handleShareOrder}>
                  <Share2 className="w-4 h-4 ml-2" />
                  مشاركة
                </Button>
              </div>
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="pt-6">
            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-blue-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    {item.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {item.type === "course" ? "دورة" : "معسكر"}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {item.level}
                          </Badge>
                        </div>
                        <h4 className="font-semibold line-clamp-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.instructor}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.duration}
                          </span>
                          {item.startDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              يبدأ: {new Date(item.startDate).toLocaleDateString("ar-SA")}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="font-bold">{item.price} ريال</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="mb-6" />

            {/* Payment Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">المجموع الفرعي</span>
                <span>{total} ريال</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>الإجمالي المدفوع</span>
                <span className="text-primary">{total} ريال</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">ابدأ التعلم الآن</h3>
              <p className="text-sm text-muted-foreground mb-4">
                يمكنك البدء فوراً في الوصول إلى محتوى الدورات التي سجلت فيها
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/courses">
                  انتقل إلى لوحة التحكم
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 hover:border-green-300 transition-colors">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Download className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">تحميل الفاتورة</h3>
              <p className="text-sm text-muted-foreground mb-4">
                قم بتحميل نسخة من فاتورة الشراء للأغراض المحاسبية أو الضريبية
              </p>
              <Button variant="outline" className="w-full" onClick={() => window.print()}>
                تحميل PDF
                <Download className="w-4 h-4 mr-2" />
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">رسالة التأكيد</h3>
              <p className="text-sm text-muted-foreground mb-4">
                تم إرسال رسالة تأكيد إلى بريدك الإلكتروني مع تفاصيل الطلب
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard">
                  التحقق من الرسائل
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Important Notice */}
        <Card className="bg-amber-50 border-amber-200 mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">ملاحظة هامة</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• تفقد بريدك الإلكتروني (حتى مجلد البريد العشوائي)</li>
                  <li>• تفقّد رسائل التنبيه في لوحة التحكم الخاصة بك</li>
                  <li>• تأكد من إكمال ملفك الشخصي للحصول على تجربة أفضل</li>
                  <li>• في حال وجود أي استفسار، تواصل مع الدعم الفني</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center space-y-4">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              الذهاب إلى لوحة التحكم
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
          <div>
            <Button variant="ghost" asChild>
              <Link href="/">
                <Home className="w-4 h-4 ml-2" />
                العودة للصفحة الرئيسية
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
