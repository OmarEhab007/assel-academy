import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, CheckCircle, Shield, Globe } from "lucide-react";
import { MicrosoftIcon, IbmIcon } from "@/components/icons/brand-icons";
import {
  SiApple,
  SiAmazonwebservices,
  SiGoogle,
  SiCisco,
  SiOracle,
  SiMeta,
} from "react-icons/si";

const accreditations = [
  {
    name: "الهيئة الوطنية للتقويم والاعتماد الأكاديمي",
    shortName: "NCAAA",
    description: "اعتراف رسمي من هيئة الاعتماد الأكاديمي السعودية لمعايير جودة التعليم.",
    year: "2020",
    icon: Award,
  },
  {
    name: "الجمعية الدولية لتعليم التكنولوجيا",
    shortName: "IATE",
    description: "اعتراف عالمي بالتميز في تعليم التقنية وتصميم المناهج.",
    year: "2021",
    icon: Globe,
  },
  {
    name: "شهادة ضمان الجودة",
    shortName: "QM",
    description: "شهادة لجودة تصميم الدورات عبر الإنترنت ومعايير مشاركة المتعلمين.",
    year: "2022",
    icon: CheckCircle,
  },
];

const certifications = [
  { name: "شريك تدريب معتمد من AWS", icon: SiAmazonwebservices, color: "#FF9900" },
  { name: "شريك معتمد من Google Cloud", icon: SiGoogle, color: "#4285F4" },
  { name: "مزود تدريب معتمد من Apple", icon: SiApple, color: "#000000" },
  { name: "أكاديمية Cisco للشبكات", icon: SiCisco, color: "#1BA0D7" },
  { name: "شريك جامعة Oracle", icon: SiOracle, color: "#F80000" },
  { name: "شريك تعليمي من Microsoft", icon: MicrosoftIcon, color: "#00A4EF" },
  { name: "شريك أكاديمي من IBM", icon: IbmIcon, color: "#0F62FE" },
  { name: "شريك تطوير من Meta", icon: SiMeta, color: "#0081FB" },
];

const qualityStandards = [
  {
    title: "تميز المناهج",
    description: "مناهج متوافقة مع الصناعة يراجعها الخبراء ويتم تحديثها بانتظام.",
    icon: Award,
  },
  {
    title: "مدربون مؤهلون",
    description: "جميع المدربين لديهم خبرة صناعية وشهادات في التدريس.",
    icon: Shield,
  },
  {
    title: "مخرجات التعلم",
    description: "أهداف تعليمية قابلة للقياس مع معدلات إنجاز ونجاح عالية.",
    icon: CheckCircle,
  },
  {
    title: "اعتراف عالمي",
    description: "شهادات معترف بها من أصحاب العمل في جميع أنحاء العالم.",
    icon: Globe,
  },
];

export default function AccreditationsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              ضمان الجودة
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              الاعتمادات والشهادات
            </h1>
            <p className="text-xl text-gray-300">
              تحافظ أكاديمية أصيل على أعلى معايير الجودة التعليمية،
              معترف بها من هيئات الاعتماد الوطنية والدولية.
            </p>
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              الاعتمادات الرسمية
            </h2>
            <p className="text-lg text-muted-foreground">
              برامجنا معترف بها رسمياً من هيئات الاعتماد الرائدة.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {accreditations.map((accred, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <accred.icon className="w-8 h-8 text-primary" />
                  </div>
                  <Badge variant="outline" className="mb-2">منذ {accred.year}</Badge>
                  <CardTitle>{accred.shortName}</CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold mb-2">{accred.name}</h3>
                  <p className="text-muted-foreground text-sm">{accred.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Training Partners */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              شريك تدريب معتمد
            </h2>
            <p className="text-lg text-muted-foreground">
              نحن مخولون رسمياً لتقديم برامج الشهادات من
              شركات التقنية الرائدة.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <cert.icon className="w-8 h-8" style={{ color: cert.color }} />
                  </div>
                  <p className="font-medium text-sm">{cert.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              معايير الجودة لدينا
            </h2>
            <p className="text-lg text-muted-foreground">
              نحافظ على معايير جودة صارمة في جميع جوانب تقديم التعليم.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityStandards.map((standard, index) => (
              <div key={index} className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <standard.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{standard.title}</h3>
                <p className="text-sm text-muted-foreground">{standard.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
