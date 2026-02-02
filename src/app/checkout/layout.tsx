import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إتمام الطلب - أكاديمية أصيل",
  description: "أكمل عملية الدفع والتسجيل في الدورات والمعسكرات التدريبية من أكاديمية أصيل.",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
