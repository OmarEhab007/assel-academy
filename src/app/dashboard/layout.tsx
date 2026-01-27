"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  GraduationCap,
  Home,
  BookOpen,
  Award,
  User,
  Settings,
  LogOut,
  Bell,
  Menu,
  Search,
} from "lucide-react";

const sidebarLinks = [
  { href: "/dashboard", icon: Home, label: "الرئيسية", exact: true },
  { href: "/dashboard/courses", icon: BookOpen, label: "دوراتي" },
  { href: "/dashboard/certificates", icon: Award, label: "شهاداتي" },
  { href: "/dashboard/profile", icon: User, label: "الملف الشخصي" },
];

// Mock user data
const mockUser = {
  name: "أحمد محمد",
  email: "ahmed@example.com",
  avatar: null,
  initials: "أم",
  notifications: 3,
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActiveLink = (href: string, exact?: boolean) => {
    if (exact) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-purple-100">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-purple">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
            أكاديمية أصيل
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const active = isActiveLink(link.href, link.exact);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${active
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-purple'
                  : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile Section */}
      <div className="p-4 border-t border-purple-100">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-purple-50">
          <Avatar className="h-10 w-10 border-2 border-purple-200">
            <AvatarImage src={mockUser.avatar || undefined} />
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-purple-700 text-white">
              {mockUser.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate">{mockUser.name}</p>
            <p className="text-xs text-muted-foreground truncate">{mockUser.email}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 via-white to-purple-50/30">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:right-0 lg:top-0 lg:h-screen lg:w-64 xl:w-72 lg:block bg-white border-l border-purple-100 shadow-sm z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="right" className="p-0 w-72">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="lg:mr-64 xl:mr-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-purple-100">
          <div className="flex items-center justify-between px-4 py-4 lg:px-8">
            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
            </Sheet>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-4 hidden md:block">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="ابحث عن دورات، موارد..."
                  className="w-full h-10 pr-11 pl-4 rounded-xl border border-gray-200 focus:border-purple-300 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {mockUser.notifications > 0 && (
                      <Badge className="absolute -top-1 -left-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                        {mockUser.notifications}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>الإشعارات</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="space-y-2 p-2">
                    <div className="p-3 rounded-lg hover:bg-purple-50 cursor-pointer transition-colors">
                      <p className="text-sm font-medium">دورة جديدة متاحة</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        تم إضافة دورة &quot;أساسيات React&quot; إلى المنصة
                      </p>
                      <p className="text-xs text-purple-600 mt-1">منذ ساعتين</p>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-purple-50 cursor-pointer transition-colors">
                      <p className="text-sm font-medium">تذكير بموعد الجلسة</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        لديك جلسة مباشرة غداً الساعة 8 مساءً
                      </p>
                      <p className="text-xs text-purple-600 mt-1">منذ 4 ساعات</p>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-purple-50 cursor-pointer transition-colors">
                      <p className="text-sm font-medium">إنجاز جديد</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        حصلت على شارة &quot;المبتدئ المتحمس&quot;
                      </p>
                      <p className="text-xs text-purple-600 mt-1">منذ يوم</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <div className="p-2">
                    <Button variant="ghost" className="w-full" size="sm">
                      عرض جميع الإشعارات
                    </Button>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden md:flex items-center gap-2 px-3">
                    <Avatar className="h-8 w-8 border-2 border-purple-200">
                      <AvatarImage src={mockUser.avatar || undefined} />
                      <AvatarFallback className="bg-gradient-to-br from-purple-600 to-purple-700 text-white text-xs">
                        {mockUser.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm">{mockUser.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>حسابي</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="cursor-pointer">
                      <User className="ml-2 h-4 w-4" />
                      الملف الشخصي
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings" className="cursor-pointer">
                      <Settings className="ml-2 h-4 w-4" />
                      الإعدادات
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/logout" className="cursor-pointer text-red-600">
                      <LogOut className="ml-2 h-4 w-4" />
                      تسجيل الخروج
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
