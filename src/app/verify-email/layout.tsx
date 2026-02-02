import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "التحقق من البريد الإلكتروني - أكاديمية أصيل",
  description: "التحقق من بريدك الإلكتروني لتفعيل حسابك في أكاديمية أصيل.",
};

export default function VerifyEmailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
