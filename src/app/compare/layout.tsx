import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مقارنة الدورات - أكاديمية أصيل",
  description: "قارن بين الدورات والمعسكرات التدريبية للعثور على الأنسب لك.",
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
