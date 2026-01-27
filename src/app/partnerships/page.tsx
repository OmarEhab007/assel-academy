import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Globe, Users, Handshake, Building } from "lucide-react";
import { MicrosoftIcon, IbmIcon } from "@/components/icons/brand-icons";
import {
  SiApple,
  SiAmazonwebservices,
  SiGoogle,
  SiMeta,
  SiCisco,
  SiOracle,
  SiSalesforce,
} from "react-icons/si";
import Link from "next/link";

const partners = [
  {
    name: "Apple",
    category: "التقنية",
    description: "شراكة Apple Developer Academy لتدريب تطوير iOS.",
    icon: SiApple,
    color: "#000000",
    programs: ["تطوير iOS", "برمجة Swift", "تصميم التطبيقات"],
  },
  {
    name: "Amazon Web Services",
    category: "السحابة",
    description: "شريك تدريب معتمد من AWS لشهادات السحابة.",
    icon: SiAmazonwebservices,
    color: "#FF9900",
    programs: ["Cloud Practitioner", "Solutions Architect", "DevOps Engineer"],
  },
  {
    name: "Google",
    category: "التقنية",
    description: "برامج Google Cloud وتطوير Android.",
    icon: SiGoogle,
    color: "#4285F4",
    programs: ["Google Cloud", "تطوير Android", "TensorFlow"],
  },
  {
    name: "Meta",
    category: "التقنية",
    description: "شراكات تطوير الميتافيرس و VR/AR.",
    icon: SiMeta,
    color: "#0081FB",
    programs: ["تطوير VR", "تطبيقات AR", "التقنيات الاجتماعية"],
  },
  {
    name: "Cisco",
    category: "الشبكات",
    description: "برامج شهادات وتدريب الشبكات.",
    icon: SiCisco,
    color: "#1BA0D7",
    programs: ["CCNA", "CCNP", "الأمن السيبراني"],
  },
  {
    name: "Oracle",
    category: "قواعد البيانات",
    description: "شهادات قواعد البيانات وبرامج المؤسسات.",
    icon: SiOracle,
    color: "#F80000",
    programs: ["إدارة قواعد البيانات", "تطوير Java", "البنية السحابية"],
  },
  {
    name: "Microsoft",
    category: "التقنية",
    description: "شهادات Azure و .NET والتقنيات السحابية.",
    icon: MicrosoftIcon,
    color: "#00A4EF",
    programs: ["Azure Cloud", "تطوير .NET", "Power Platform"],
  },
  {
    name: "IBM",
    category: "الذكاء الاصطناعي",
    description: "برامج الذكاء الاصطناعي والحوسبة الكمية.",
    icon: IbmIcon,
    color: "#0F62FE",
    programs: ["Watson AI", "Quantum Computing", "Cloud Pak"],
  },
  {
    name: "Salesforce",
    category: "CRM",
    description: "شهادات إدارة علاقات العملاء والتطوير السحابي.",
    icon: SiSalesforce,
    color: "#00A1E0",
    programs: ["Salesforce Admin", "Developer", "Marketing Cloud"],
  },
];

const partnershipTypes = [
  {
    icon: Building,
    title: "شركاء التقنية",
    description: "شركات تقنية رائدة تقدم المناهج والشهادات.",
    count: 15,
  },
  {
    icon: Globe,
    title: "شركاء أكاديميون",
    description: "جامعات ومؤسسات تعليمية حول العالم.",
    count: 8,
  },
  {
    icon: Users,
    title: "شركاء التوظيف",
    description: "شركات توظف خريجينا بشكل نشط.",
    count: 50,
  },
  {
    icon: Handshake,
    title: "شركاء حكوميون",
    description: "مبادرات حكومية وبرامج تطوير القوى العاملة.",
    count: 5,
  },
];

export default function PartnershipsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              شبكة عالمية
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              شراكاتنا
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              تتعاون أكاديمية أصيل مع أكثر من 60 منظمة عالمية رائدة
              لتقديم تعليم تقني عالمي المستوى.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                كن شريكاً
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white">
            {partnershipTypes.map((type, index) => (
              <div key={index} className="text-center">
                <type.icon className="w-10 h-10 mx-auto mb-3" />
                <div className="text-3xl font-bold mb-1">+{type.count}</div>
                <div className="font-semibold">{type.title}</div>
                <div className="text-sm text-white/70">{type.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              شركاء التقنية
            </h2>
            <p className="text-lg text-muted-foreground">
              شراكاتنا مع شركات التقنية الرائدة تضمن أن مناهجنا
              محدثة وشهاداتنا معترف بها في الصناعة.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center">
                      <partner.icon className="w-8 h-8" style={{ color: partner.color }} />
                    </div>
                    <div>
                      <CardTitle>{partner.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">{partner.category}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{partner.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {partner.programs.map((program, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {program}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            مهتم بالشراكة؟
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            انضم إلى شبكة شركائنا وساهم في تشكيل مستقبل التعليم التقني
            في المملكة العربية السعودية.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">
              تواصل مع فريق الشراكات
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
