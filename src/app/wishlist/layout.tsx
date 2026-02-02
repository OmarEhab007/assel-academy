import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "قائمة الرغبات - أكاديمية أصيل",
  description: "قائمة الدورات والمعسكرات المحفوظة في قائمة رغباتك.",
};

export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
