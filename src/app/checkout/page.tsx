"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  CreditCard,
  Apple,
  CheckCircle2,
  Loader2,
  X,
  Clock,
  Calendar,
} from "lucide-react";

// Mock cart data (in real app, this would come from cart state)
const cartItems = [
  {
    id: 1,
    type: "course",
    title: "تطوير تطبيقات الويب الحديثة باستخدام React",
    instructor: "أحمد المحمد",
    price: 450,
    originalPrice: 600,
    image: "⚛️",
    level: "متوسط",
    duration: "8 أسابيع",
    category: "البرمجة",
  },
  {
    id: 2,
    type: "bootcamp",
    title: "معسكر الذكاء الاصطناعي الشامل",
    instructor: "د. سارة العلي",
    price: 2500,
    originalPrice: 3000,
    image: "🤖",
    level: "متقدم",
    duration: "12 أسبوع",
    startDate: "2026-03-01",
    category: "الذكاء الاصطناعي",
  },
];

type PaymentMethod = "card" | "applepay" | "mada";

export default function CheckoutPage() {
  const router = useRouter();
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("card");
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    name: "",
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const discount = couponApplied ? couponDiscount : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    // Mock coupon validation
    if (couponCode.toLowerCase() === "welcome10") {
      setCouponApplied(true);
      setCouponDiscount(Math.round(subtotal * 0.1)); // 10% discount
    } else {
      alert("رمز الكوبون غير صالح");
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(false);
    setCouponDiscount(0);
    setCouponCode("");
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!termsAccepted) {
      alert("يرجى الموافقة على الشروط والأحكام");
      return;
    }

    if (selectedPayment === "card") {
      const cardNum = cardDetails.cardNumber.replace(/\s/g, "");
      if (!cardNum || cardNum.length < 13 || cardNum.length > 19) {
        alert("يرجى إدخال رقم بطاقة صالح");
        return;
      }
      if (!cardDetails.cvv || cardDetails.cvv.length < 3) {
        alert("يرجى إدخال رمز CVV صالح");
        return;
      }
      if (!cardDetails.expiryMonth || !cardDetails.expiryYear) {
        alert("يرجى إدخال تاريخ انتهاء البطاقة");
        return;
      }
      if (!cardDetails.name.trim()) {
        alert("يرجى إدخال الاسم على البطاقة");
        return;
      }
    }

    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Redirect to success page
    router.push("/checkout/success");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">
            الرئيسية
          </Link>
          <span>/</span>
          <span className="text-foreground">إتمام الطلب</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle>ملخص الطلب ({cartItems.length} عناصر)</CardTitle>
                <CardDescription>راجع العناصر في سلة المشتريات</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-blue-100 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                        {item.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <Badge variant="outline" className="mb-2">
                              {item.type === "course" ? "دورة" : "معسكر"}
                            </Badge>
                            <h4 className="font-semibold line-clamp-2">{item.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{item.instructor}</p>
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
                            <div className="font-bold text-lg">{item.price} ريال</div>
                            {item.originalPrice > item.price && (
                              <div className="text-sm text-muted-foreground line-through">
                                {item.originalPrice} ريال
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle>طريقة الدفع</CardTitle>
                <CardDescription>اختر طريقة الدفع المناسبة لك</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Card Payment */}
                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPayment === "card" ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedPayment("card")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">بطاقة ائتمانية/خصم</h4>
                          <p className="text-sm text-muted-foreground">Visa, Mastercard, Mada</p>
                        </div>
                      </div>
                      {selectedPayment === "card" && (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      )}
                    </div>

                    {selectedPayment === "card" && (
                      <div className="mt-4 space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">رقم البطاقة</label>
                          <Input
                            placeholder="1234 5678 9012 3456"
                            value={cardDetails.cardNumber}
                            onChange={(e) => {
                              const value = e.target.value.replace(/[^0-9\s]/g, "");
                              const formatted = value.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim();
                              setCardDetails({ ...cardDetails, cardNumber: formatted });
                            }}
                            inputMode="numeric"
                            autoComplete="cc-number"
                            maxLength={19}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">الاسم على البطاقة</label>
                          <Input
                            placeholder="الاسم الكامل كما يظهر على البطاقة"
                            value={cardDetails.name}
                            onChange={(e) =>
                              setCardDetails({ ...cardDetails, name: e.target.value })
                            }
                            autoComplete="cc-name"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">تاريخ الانتهاء</label>
                            <div className="flex gap-2">
                              <Input
                                placeholder="MM"
                                value={cardDetails.expiryMonth}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/[^0-9]/g, "");
                                  if (value === "" || (parseInt(value) >= 0 && parseInt(value) <= 12)) {
                                    setCardDetails({ ...cardDetails, expiryMonth: value });
                                  }
                                }}
                                inputMode="numeric"
                                autoComplete="cc-exp-month"
                                maxLength={2}
                              />
                              <Input
                                placeholder="YY"
                                value={cardDetails.expiryYear}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/[^0-9]/g, "");
                                  setCardDetails({ ...cardDetails, expiryYear: value });
                                }}
                                inputMode="numeric"
                                autoComplete="cc-exp-year"
                                maxLength={2}
                              />
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium mb-2 block">CVV</label>
                            <Input
                              placeholder="123"
                              type="password"
                              value={cardDetails.cvv}
                              onChange={(e) => {
                                const value = e.target.value.replace(/[^0-9]/g, "");
                                setCardDetails({ ...cardDetails, cvv: value });
                              }}
                              inputMode="numeric"
                              autoComplete="cc-csc"
                              maxLength={4}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Apple Pay */}
                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPayment === "applepay"
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedPayment("applepay")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                          <Apple className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Apple Pay</h4>
                          <p className="text-sm text-muted-foreground">ادفع باستخدام Touch ID أو Face ID</p>
                        </div>
                      </div>
                      {selectedPayment === "applepay" && (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      )}
                    </div>
                  </div>

                  {/* Mada */}
                  <div
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedPayment === "mada"
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedPayment("mada")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-xs">مدى</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">مدى</h4>
                          <p className="text-sm text-muted-foreground">الدفع باستخدام بطاقة مدى</p>
                        </div>
                      </div>
                      {selectedPayment === "mada" && (
                        <CheckCircle2 className="w-6 h-6 text-primary" />
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Terms & Conditions */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    checked={termsAccepted}
                    onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                  />
                  <label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                    أوافق على{" "}
                    <Link href="/terms" className="text-primary hover:underline font-medium">
                      الشروط والأحكام
                    </Link>
                    {" "}و{" "}
                    <Link href="/privacy" className="text-primary hover:underline font-medium">
                      سياسة الخصوصية
                    </Link>
                    {" "}لأكاديمية أصيل. أفهم أن الدفع سيتم معالجته بشكل آمن.
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Order Summary & Payment */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>ملخص الأسعار</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">المجموع الفرعي</span>
                    <span className="font-semibold">{subtotal} ريال</span>
                  </div>

                  {/* Coupon */}
                  <div className="border rounded-lg p-3">
                    {couponApplied ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <div>
                            <p className="text-sm font-medium text-green-700">تم تطبيق الكوبون</p>
                            <p className="text-xs text-muted-foreground">خصم {couponDiscount} ريال</p>
                          </div>
                        </div>
                        <button
                          onClick={handleRemoveCoupon}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Input
                          placeholder="رمز الكوبون"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleApplyCoupon}
                          disabled={!couponCode}
                        >
                          تطبيق
                        </Button>
                      </div>
                    )}
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">الخصم</span>
                      <span className="font-semibold text-green-600">-{discount} ريال</span>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between">
                    <span className="font-bold text-lg">الإجمالي</span>
                    <span className="font-bold text-lg text-primary">{total} ريال</span>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    يشمل ضمان استرداد الأموال لمدة 7 أيام
                  </p>
                </CardContent>
              </Card>

              {/* Place Order Button */}
              <form onSubmit={handlePlaceOrder}>
                <Button
                  type="submit"
                  className="w-full h-12 text-lg"
                  disabled={isProcessing || !termsAccepted}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      جاري معالجة الدفع...
                    </>
                  ) : (
                    <>
                      إتمام الطلب
                      <ArrowLeft className="w-5 h-5 mr-2" />
                    </>
                  )}
                </Button>
              </form>

              {/* Security Notice */}
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <p className="text-sm text-green-800">
                  معاملتك آمنة ومشفرة بنسبة 100%. نحن لا نحتفظ ببيانات بطاقتك.
                </p>
              </div>

              {/* Contact Support */}
              <div className="text-center text-sm text-muted-foreground">
                <p>هل تحتاج إلى مساعدة؟</p>
                <Link href="/contact" className="text-primary hover:underline font-medium">
                  تواصل معنا
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
