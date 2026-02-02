"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  Download,
  Share2,
  ExternalLink,
  Calendar,
  CheckCircle,
  Trophy,
  Star,
} from "lucide-react";

// Mock certificates data
const certificates = [
  {
    id: "CERT-12345",
    courseName: "أساسيات JavaScript",
    instructor: "د. خالد سعيد",
    issueDate: "2026-01-05",
    completionDate: "2026-01-05",
    credentialId: "JS-2026-12345",
    skills: ["JavaScript", "البرمجة", "تطوير الويب"],
    verificationUrl: "https://verify.assel-academy.com/CERT-12345",
    grade: "ممتاز",
    score: 95,
  },
  {
    id: "CERT-12346",
    courseName: "Git و GitHub للمطورين",
    instructor: "م. ليلى محمود",
    issueDate: "2025-12-20",
    completionDate: "2025-12-20",
    credentialId: "GIT-2025-12346",
    skills: ["Git", "GitHub", "Version Control"],
    verificationUrl: "https://verify.assel-academy.com/CERT-12346",
    grade: "جيد جداً",
    score: 88,
  },
  {
    id: "CERT-12347",
    courseName: "HTML و CSS المتقدم",
    instructor: "أ. منى أحمد",
    issueDate: "2025-12-05",
    completionDate: "2025-12-05",
    credentialId: "HTML-2025-12347",
    skills: ["HTML5", "CSS3", "Responsive Design"],
    verificationUrl: "https://verify.assel-academy.com/CERT-12347",
    grade: "ممتاز",
    score: 92,
  },
  {
    id: "CERT-12348",
    courseName: "أساسيات البرمجة",
    instructor: "د. أحمد محمود",
    issueDate: "2025-11-10",
    completionDate: "2025-11-10",
    credentialId: "PROG-2025-12348",
    skills: ["البرمجة", "الخوارزميات", "Problem Solving"],
    verificationUrl: "https://verify.assel-academy.com/CERT-12348",
    grade: "ممتاز",
    score: 96,
  },
  {
    id: "CERT-12349",
    courseName: "مقدمة في قواعد البيانات",
    instructor: "م. سارة علي",
    issueDate: "2025-10-25",
    completionDate: "2025-10-25",
    credentialId: "DB-2025-12349",
    skills: ["SQL", "Database Design", "Data Management"],
    verificationUrl: "https://verify.assel-academy.com/CERT-12349",
    grade: "جيد جداً",
    score: 89,
  },
];

const stats = {
  totalCertificates: certificates.length,
  thisYear: certificates.filter(c => c.issueDate.startsWith('2026')).length,
  averageScore: Math.round(certificates.reduce((sum, cert) => sum + cert.score, 0) / certificates.length),
  excellentGrades: certificates.filter(c => c.grade === "ممتاز").length,
};

export default function CertificatesPage() {
  const handleDownload = (certId: string) => {
    console.log(`Downloading certificate: ${certId}`);
    // Implement download logic
  };

  const handleShare = (certId: string) => {
    console.log(`Sharing certificate: ${certId}`);
    // Implement share logic
  };

  const handleVerify = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white shadow-purple-lg">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <Award className="w-8 h-8" />
              شهاداتي
            </h1>
            <p className="text-purple-100 text-lg">
              جميع الشهادات التي حصلت عليها من إتمام الدورات
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center">
              <Trophy className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stats.totalCertificates}</h3>
            <p className="text-sm text-muted-foreground">إجمالي الشهادات</p>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stats.thisYear}</h3>
            <p className="text-sm text-muted-foreground">هذا العام</p>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stats.averageScore}%</h3>
            <p className="text-sm text-muted-foreground">متوسط الدرجات</p>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stats.excellentGrades}</h3>
            <p className="text-sm text-muted-foreground">تقدير ممتاز</p>
          </CardContent>
        </Card>
      </div>

      {/* Certificates List */}
      <div>
        <h2 className="text-2xl font-bold mb-6">جميع الشهادات</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <Card key={cert.id} className="overflow-hidden border-purple-100 hover:shadow-lg transition-all">
              {/* Certificate Preview */}
              <div className="relative h-64 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 p-8 text-white">
                <div className="absolute top-4 right-4">
                  <CheckCircle className="w-8 h-8 text-white/80" />
                </div>
                <div className="absolute top-4 left-4">
                  <Award className="w-12 h-12 text-white/20" />
                </div>

                <div className="h-full flex flex-col justify-between">
                  <div>
                    <Badge className="bg-white/20 text-white border-white/30 mb-4">
                      شهادة إتمام
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2 line-clamp-2">
                      {cert.courseName}
                    </h3>
                    <p className="text-purple-100 text-sm mb-4">
                      مُقدمة من أكاديمية أصيل
                    </p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-purple-100">المدرب:</span>
                      <span className="font-semibold">{cert.instructor}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-100">التقدير:</span>
                      <span className="font-semibold">{cert.grade} ({cert.score}%)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-100">تاريخ الإصدار:</span>
                      <span className="font-semibold" suppressHydrationWarning>
                        {new Date(cert.issueDate).toLocaleDateString('ar-SA', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 left-4">
                  <div className="h-px bg-white/20" />
                  <p className="text-xs text-purple-200 mt-2">
                    رقم الاعتماد: {cert.credentialId}
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Skills */}
                <div>
                  <p className="text-sm font-medium mb-2 text-muted-foreground">
                    المهارات المكتسبة:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <Button
                    onClick={() => handleDownload(cert.id)}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                    size="sm"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleShare(cert.id)}
                    variant="outline"
                    size="sm"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleVerify(cert.verificationUrl)}
                    variant="outline"
                    size="sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground text-center">
                    يمكنك مشاركة هذه الشهادة على LinkedIn أو تنزيلها بصيغة PDF
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Empty State for No Certificates */}
      {certificates.length === 0 && (
        <Card className="border-purple-100">
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-10 h-10 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">لا توجد شهادات بعد</h3>
            <p className="text-muted-foreground mb-6">
              أكمل دوراتك للحصول على شهادات إتمام معتمدة
            </p>
            <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
              استعرض الدورات
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Info Card */}
      <Card className="border-purple-100 bg-gradient-to-r from-purple-50 to-white">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">عن الشهادات</h3>
              <p className="text-sm text-muted-foreground mb-3">
                جميع الشهادات الصادرة من أكاديمية أصيل معتمدة ويمكن التحقق منها عبر الإنترنت.
                يمكنك مشاركتها مع أصحاب العمل أو على منصات التواصل المهني مثل LinkedIn.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">
                  <CheckCircle className="w-3 h-3 ml-1" />
                  معتمدة رسمياً
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <CheckCircle className="w-3 h-3 ml-1" />
                  قابلة للتحقق
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <CheckCircle className="w-3 h-3 ml-1" />
                  مقبولة عالمياً
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
