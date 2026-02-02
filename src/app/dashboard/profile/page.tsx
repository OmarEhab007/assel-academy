"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Lock,
  Bell,
  Globe,
  Github,
  Linkedin,
  Twitter,
  Camera,
  Save,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  Code,
  Database,
  Smartphone,
  Palette,
  Cpu,
} from "lucide-react";

// Mock user data
const mockUser = {
  firstName: "أحمد",
  lastName: "محمد",
  username: "ahmed_m",
  email: "ahmed@example.com",
  phone: "+966 50 123 4567",
  location: "الرياض، المملكة العربية السعودية",
  bio: "مطور ويب متحمس، أحب تعلم التقنيات الحديثة وبناء تطبيقات مبتكرة.",
  website: "https://ahmed-portfolio.com",
  github: "ahmed-dev",
  linkedin: "ahmed-mohammed",
  twitter: "@ahmed_dev",
  joinDate: "2025-10-01",
  avatar: null,
  interests: ["web", "backend", "ai"],
};

const programmingTracks = [
  { id: "web", name: "تطوير الويب", icon: Globe, color: "bg-blue-500" },
  { id: "mobile", name: "تطوير التطبيقات", icon: Smartphone, color: "bg-green-500" },
  { id: "backend", name: "البرمجة الخلفية", icon: Database, color: "bg-purple-500" },
  { id: "ai", name: "الذكاء الاصطناعي", icon: Cpu, color: "bg-orange-500" },
  { id: "design", name: "تصميم UI/UX", icon: Palette, color: "bg-pink-500" },
  { id: "general", name: "برمجة عامة", icon: Code, color: "bg-gray-500" },
];

export default function ProfilePage() {
  const [formData, setFormData] = useState(mockUser);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(mockUser.interests);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState({
    emailCourses: true,
    emailUpdates: true,
    emailMarketing: false,
    pushCourses: true,
    pushMessages: true,
  });

  const handleSaveProfile = () => {
    console.log("Saving profile:", formData);
    // Implement save logic
  };

  const handleChangePassword = () => {
    console.log("Changing password:", passwordData);
    // Implement password change logic
  };

  const handleSaveNotifications = () => {
    console.log("Saving notifications:", notifications);
    // Implement save logic
  };

  const toggleInterest = (trackId: string) => {
    setSelectedInterests(prev =>
      prev.includes(trackId)
        ? prev.filter(id => id !== trackId)
        : [...prev, trackId]
    );
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">الملف الشخصي</h1>
        <p className="text-muted-foreground">
          إدارة معلومات حسابك وإعداداتك
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-4 gap-2">
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            المعلومات
          </TabsTrigger>
          <TabsTrigger value="interests" className="gap-2">
            <Code className="w-4 h-4" />
            الاهتمامات
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Lock className="w-4 h-4" />
            الأمان
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            الإشعارات
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle>المعلومات الشخصية</CardTitle>
              <CardDescription>
                قم بتحديث معلوماتك الشخصية وصورة الملف الشخصي
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-6">
                <Avatar className="w-24 h-24 border-4 border-purple-100">
                  <AvatarImage src={formData.avatar || undefined} />
                  <AvatarFallback className="bg-gradient-to-br from-purple-600 to-purple-700 text-white text-2xl">
                    {formData.firstName[0]}{formData.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="gap-2">
                    <Camera className="w-4 h-4" />
                    تغيير الصورة
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    JPG, GIF or PNG. بحد أقصى 1MB
                  </p>
                </div>
              </div>

              <Separator />

              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">الاسم الأول</label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="pr-11 h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">اسم العائلة</label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">اسم المستخدم</label>
                  <div className="relative">
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
                    <Input
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      className="pr-8 h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">البريد الإلكتروني</label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pr-11 h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">رقم الجوال</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="pr-11 h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">الموقع</label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="pr-11 h-11"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">نبذة عني</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-purple-300 focus:ring-2 focus:ring-purple-100 outline-none transition-all resize-none"
                  placeholder="اكتب نبذة مختصرة عنك..."
                />
              </div>

              <Separator />

              {/* Social Links */}
              <div>
                <h3 className="font-semibold mb-4">الروابط الاجتماعية</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">الموقع الشخصي</label>
                    <div className="relative">
                      <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="pr-11 h-11"
                        placeholder="https://"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">GitHub</label>
                      <div className="relative">
                        <Github className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          value={formData.github}
                          onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                          className="pr-11 h-11"
                          placeholder="username"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">LinkedIn</label>
                      <div className="relative">
                        <Linkedin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          value={formData.linkedin}
                          onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                          className="pr-11 h-11"
                          placeholder="username"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Twitter</label>
                      <div className="relative">
                        <Twitter className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          value={formData.twitter}
                          onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                          className="pr-11 h-11"
                          placeholder="@username"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 inline ml-1" />
                  عضو منذ <span suppressHydrationWarning>{new Date(formData.joinDate).toLocaleDateString('ar-SA', {
                    year: 'numeric',
                    month: 'long'
                  })}</span>
                </div>
                <Button
                  onClick={handleSaveProfile}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  <Save className="w-4 h-4 ml-2" />
                  حفظ التغييرات
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interests Tab */}
        <TabsContent value="interests" className="space-y-6">
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle>مجالات الاهتمام</CardTitle>
              <CardDescription>
                اختر المجالات التي تهتم بها لنقترح عليك محتوى مناسب
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {programmingTracks.map((track) => {
                  const Icon = track.icon;
                  const isSelected = selectedInterests.includes(track.id);
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => toggleInterest(track.id)}
                      className={`
                        relative p-4 rounded-xl border-2 transition-all text-right
                        ${isSelected
                          ? 'border-purple-500 bg-purple-50 shadow-md'
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 rounded-xl ${track.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{track.name}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute top-3 left-3">
                          <CheckCircle className="w-6 h-6 text-purple-600 fill-current" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button
                  onClick={() => {
                    console.log("Saving interests:", selectedInterests);
                    setFormData({ ...formData, interests: selectedInterests });
                  }}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  <Save className="w-4 h-4 ml-2" />
                  حفظ التغييرات
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle>تغيير كلمة المرور</CardTitle>
              <CardDescription>
                تأكد من استخدام كلمة مرور قوية ومختلفة عن الحسابات الأخرى
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">كلمة المرور الحالية</label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type={showCurrentPassword ? "text" : "password"}
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="pr-11 pl-11 h-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">كلمة المرور الجديدة</label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type={showNewPassword ? "text" : "password"}
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="pr-11 pl-11 h-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    يجب أن تحتوي على 8 أحرف على الأقل
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">تأكيد كلمة المرور الجديدة</label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="pr-11 pl-11 h-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button
                  onClick={handleChangePassword}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  <Shield className="w-4 h-4 ml-2" />
                  تحديث كلمة المرور
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle>المصادقة الثنائية</CardTitle>
              <CardDescription>
                أضف طبقة أمان إضافية لحسابك
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium mb-1">تفعيل المصادقة الثنائية</p>
                  <p className="text-sm text-muted-foreground">
                    استخدم تطبيق المصادقة للحصول على رمز تحقق عند تسجيل الدخول
                  </p>
                </div>
                <Button variant="outline">
                  تفعيل
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-purple-100">
            <CardHeader>
              <CardTitle>إعدادات الإشعارات</CardTitle>
              <CardDescription>
                اختر كيف تريد أن نتواصل معك
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">إشعارات البريد الإلكتروني</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">تحديثات الدورات</p>
                      <p className="text-sm text-muted-foreground">
                        إشعارات عن الدروس الجديدة والمواد التعليمية
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.emailCourses}
                      onChange={(e) => setNotifications({ ...notifications, emailCourses: e.target.checked })}
                      className="w-4 h-4 rounded"
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">التحديثات والأخبار</p>
                      <p className="text-sm text-muted-foreground">
                        آخر الأخبار والتحديثات من أكاديمية أصيل
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.emailUpdates}
                      onChange={(e) => setNotifications({ ...notifications, emailUpdates: e.target.checked })}
                      className="w-4 h-4 rounded"
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">العروض والتسويق</p>
                      <p className="text-sm text-muted-foreground">
                        عروض خاصة وفرص تدريبية
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.emailMarketing}
                      onChange={(e) => setNotifications({ ...notifications, emailMarketing: e.target.checked })}
                      className="w-4 h-4 rounded"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-4">الإشعارات الفورية</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">تذكيرات الدورات</p>
                      <p className="text-sm text-muted-foreground">
                        تذكيرات بالدروس والجلسات القادمة
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.pushCourses}
                      onChange={(e) => setNotifications({ ...notifications, pushCourses: e.target.checked })}
                      className="w-4 h-4 rounded"
                    />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">الرسائل والتعليقات</p>
                      <p className="text-sm text-muted-foreground">
                        إشعارات عن الرسائل والتعليقات الجديدة
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.pushMessages}
                      onChange={(e) => setNotifications({ ...notifications, pushMessages: e.target.checked })}
                      className="w-4 h-4 rounded"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button
                  onClick={handleSaveNotifications}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                >
                  <Save className="w-4 h-4 ml-2" />
                  حفظ التغييرات
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
