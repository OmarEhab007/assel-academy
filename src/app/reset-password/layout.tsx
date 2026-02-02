import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إعادة تعيين كلمة المرور - أكاديمية أصيل",
  description: "إعادة تعيين كلمة المرور لحسابك في أكاديمية أصيل.",
};

export default function ResetPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
