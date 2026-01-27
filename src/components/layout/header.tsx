"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Code,
  Cloud,
  Gamepad2,
  Wrench,
  BookOpen,
  Trophy,
  Bug,
  Building,
  Award,
  Handshake,
  School,
  GraduationCap,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const aboutLinks = [
  {
    title: "عن الأكاديمية",
    href: "/about",
    description: "تعرف على رؤيتنا ورسالتنا وقصتنا",
    icon: Building,
  },
  {
    title: "الاعتمادات",
    href: "/accreditations",
    description: "شهاداتنا ومعايير الجودة",
    icon: Award,
  },
  {
    title: "الشراكات",
    href: "/partnerships",
    description: "شراكات عالمية مع رواد الصناعة",
    icon: Handshake,
  },
];

const academiesLinks = [
  {
    title: "أكاديمية Apple للمطورين",
    href: "/academies/apple",
    description: "تطوير تطبيقات iOS و macOS",
    icon: Code,
  },
  {
    title: "أكاديمية الميتافيرس",
    href: "/academies/metaverse",
    description: "الواقع الافتراضي والتجارب الغامرة",
    icon: Gamepad2,
  },
  {
    title: "أكاديمية Holberton",
    href: "/academies/holberton",
    description: "أساسيات هندسة البرمجيات",
    icon: GraduationCap,
  },
  {
    title: "أكاديمية السحابة",
    href: "/academies/cloud",
    description: "الحوسبة السحابية والبنية التحتية",
    icon: Cloud,
  },
  {
    title: "The Garage",
    href: "/academies/garage",
    description: "مركز الابتكار وريادة الأعمال",
    icon: Wrench,
  },
];

const platformsLinks = [
  {
    title: "منصة سطر",
    href: "/platforms/satr",
    description: "منصة التعلم الإلكتروني",
    icon: BookOpen,
  },
  {
    title: "تحديات أصيل",
    href: "/platforms/challenges",
    description: "تحديات البرمجة التنافسية",
    icon: Trophy,
  },
  {
    title: "مكافآت الثغرات",
    href: "/platforms/bug-bounty",
    description: "مكافآت اكتشاف الثغرات الأمنية",
    icon: Bug,
  },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft"
          : "bg-white"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex" dir="rtl">
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "text-sm font-medium",
                      isActive("/") && pathname === "/" && "bg-accent text-primary"
                    )}
                  >
                    الرئيسية
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "text-sm font-medium",
                    isActive("/about") && "bg-accent text-primary"
                  )}
                >
                  عن الأكاديمية
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {aboutLinks.map((link) => (
                      <ListItem
                        key={link.title}
                        title={link.title}
                        href={link.href}
                        icon={link.icon}
                      >
                        {link.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "text-sm font-medium",
                    isActive("/academies") && "bg-accent text-primary"
                  )}
                >
                  الأكاديميات التابعة
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {academiesLinks.map((link) => (
                      <ListItem
                        key={link.title}
                        title={link.title}
                        href={link.href}
                        icon={link.icon}
                      >
                        {link.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={cn(
                    "text-sm font-medium",
                    isActive("/platforms") && "bg-accent text-primary"
                  )}
                >
                  المنصات
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {platformsLinks.map((link) => (
                      <ListItem
                        key={link.title}
                        title={link.title}
                        href={link.href}
                        icon={link.icon}
                      >
                        {link.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/bootcamps" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "text-sm font-medium",
                      isActive("/bootcamps") && "bg-accent text-primary"
                    )}
                  >
                    المعسكرات
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/schools" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "text-sm font-medium",
                      isActive("/schools") && "bg-accent text-primary"
                    )}
                  >
                    <School className="w-4 h-4 ml-1" />
                    مدارس أصيل
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Auth Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              className="gradient-primary hover:opacity-90 transition-opacity shadow-purple px-6"
              asChild
            >
              <Link href="/login">سجل الدخول</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:w-[400px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-end">
                  <Logo size="sm" />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                <Link
                  href="/"
                  className="px-3 py-2 rounded-md hover:bg-accent transition-colors text-right"
                  onClick={() => setIsMobileOpen(false)}
                >
                  الرئيسية
                </Link>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="about" className="border-none">
                    <AccordionTrigger className="px-3 py-2 hover:bg-accent rounded-md hover:no-underline justify-end flex-row-reverse">
                      عن الأكاديمية
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-2 pr-4">
                        {aboutLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent/50 transition-colors text-right"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {link.title}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="academies" className="border-none">
                    <AccordionTrigger className="px-3 py-2 hover:bg-accent rounded-md hover:no-underline justify-end flex-row-reverse">
                      الأكاديميات التابعة
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-2 pr-4">
                        {academiesLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent/50 transition-colors text-right"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {link.title}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="platforms" className="border-none">
                    <AccordionTrigger className="px-3 py-2 hover:bg-accent rounded-md hover:no-underline justify-end flex-row-reverse">
                      المنصات
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-2 pr-4">
                        {platformsLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent/50 transition-colors text-right"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            {link.title}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Link
                  href="/bootcamps"
                  className="px-3 py-2 rounded-md hover:bg-accent transition-colors text-right"
                  onClick={() => setIsMobileOpen(false)}
                >
                  المعسكرات
                </Link>

                <Link
                  href="/schools"
                  className="px-3 py-2 rounded-md hover:bg-accent transition-colors flex items-center gap-2 justify-end"
                  onClick={() => setIsMobileOpen(false)}
                >
                  مدارس أصيل
                  <School className="w-4 h-4" />
                </Link>

                <div className="border-t pt-4 mt-4">
                  <Button className="w-full gradient-primary" asChild>
                    <Link href="/login" onClick={() => setIsMobileOpen(false)}>
                      سجل الدخول
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & {
    title: string;
    icon: React.ElementType;
  }
>(({ className, title, children, icon: Icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-xl p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-primary" />
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1 mr-6">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default Header;
