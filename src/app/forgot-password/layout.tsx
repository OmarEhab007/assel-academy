import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "نسيت كلمة المرور - أكاديمية أصيل",
  description: "استعادة كلمة المرور لحسابك في أكاديمية أصيل.",
};

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
