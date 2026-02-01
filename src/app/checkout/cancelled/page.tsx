"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  XCircle,
  RefreshCw,
  ShoppingBag,
  Home,
  ArrowLeft,
  HeadphonesIcon,
} from "lucide-react";

export default function CheckoutCancelledPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Cancelled Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            تم إلغاء عملية الدفع
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            تم إلغاء عملية الدفع بناءً على طلبك أو حدث خطأ أثناء المعالجة.
            سلة المشتريات الخاصة بك محفوظة ويمكنك إعادة المحاولة في أي وقت.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* What Happened */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-blue-600" />
                ما الذي حدث؟
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>قد تكون ألغيت عملية الدفع يدوياً من نافذة البنك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>حدث خطأ مؤقت في الاتصال مع بوابة الدفع</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>انتهت مهلة الدفع المحددة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>تم رفض المعاملة من قبل البنك لأسباب أمنية</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-green-600" />
                ماذا يمكنك أن تفعل؟
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                  <span>سلة المشتريات محفوظة ويمكنك متابعتها</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                  <span>تحقق من رصيد بطاقتك وحدود السحب اليومي</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                  <span>حاول استخدام طريقة دفع أخرى</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                  <span>تواصل معنا إذا استمرت المشكلة</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Important Notice */}
        <Card className="bg-amber-50 border-amber-200 mb-8">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-amber-600" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">هل تم الخصم من حسابك؟</h4>
                <p className="text-sm text-muted-foreground">
                  إذا تم خصم المبلغ من حسابك ولكن ظهرت هذه الصفحة، فلا تقلق!
                  المبلغ سيعود تلقائياً إلى حسابك خلال 3-5 أيام عمل كحد أقصى.
                  إذا لم تكن متأكداً، تواصل معنا وسنساعدك في التحقق من حالة المعاملة.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" asChild>
            <Link href="/checkout">
              <RefreshCw className="w-5 h-5 mr-2" />
              إعادة المحاولة
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/dashboard/courses">
              <ShoppingBag className="w-5 h-5 mr-2" />
              عرض سلة المشتريات
            </Link>
          </Button>
        </div>

        {/* Support Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HeadphonesIcon className="w-5 h-5 text-primary" />
              هل تحتاج إلى مساعدة؟
            </CardTitle>
            <CardDescription>
              فريق الدعم متاح لمساعدتك في أي وقت
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/contact">
                <Button variant="outline" className="w-full h-12 justify-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center ml-3">
                    <HeadphonesIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">تواصل معنا</div>
                    <div className="text-xs text-muted-foreground">أرسل استفسارك وسنرد عليك</div>
                  </div>
                </Button>
              </Link>

              <a href="mailto:support@assel.academy">
                <Button variant="outline" className="w-full h-12 justify-start">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center ml-3">
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">البريد الإلكتروني</div>
                    <div className="text-xs text-muted-foreground">support@assel.academy</div>
                  </div>
                </Button>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t">
              <p className="text-sm text-muted-foreground text-center">
                أوقات العمل: الأحد - الخميس، 9:00 ص - 5:00 م (توقيت السعودية)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Button variant="ghost" asChild>
            <Link href="/">
              <Home className="w-4 h-4 ml-2" />
              العودة إلى الصفحة الرئيسية
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
