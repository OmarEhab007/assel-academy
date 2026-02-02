import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "البحث - أكاديمية أصيل",
  description: "ابحث عن الدورات والمعسكرات التدريبية والأخبار في أكاديمية أصيل.",
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
