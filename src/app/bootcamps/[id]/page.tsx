"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Clock,
  Calendar,
  Users,
  Award,
  CheckCircle,
  Play,
  FileText,
  Briefcase,
  ArrowLeft,
  MapPin,
  Globe,
  GraduationCap,
  Target,
  Laptop,
  BookOpen,
  Share2,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Bootcamps database
const bootcampsData = [
  {
    id: 1,
    title: "تطوير الويب المتكامل",
    subtitle: "من الصفر إلى مطور محترف",
    description:
      "احترف تقنيات الويب الحديثة وكن مطور ويب متكامل جاهزاً لسوق العمل. يغطي هذا المعسكر الشامل كل شيء من أساسيات HTML/CSS إلى تطبيقات React و Node.js المتقدمة. ستتعلم كيفية بناء تطبيقات ويب كاملة من الصفر، والعمل مع قواعد البيانات، ونشر تطبيقاتك على السحابة.",
    duration: "16 أسبوع",
    hours: "480 ساعة تدريبية",
    level: "مبتدئ",
    students: 1250,
    startDate: "15 مارس 2026",
    endDate: "5 يوليو 2026",
    registrationDeadline: "10 مارس 2026",
    format: "هجين",
    location: "حرم الرياض + عبر الإنترنت",
    language: "العربية",
    price: "مجاني",
    certificate: "شهادة معتمدة",
    category: "تطوير الويب",
    color: "from-blue-600 via-blue-700 to-indigo-800",
    instructor: {
      name: "أحمد القحطاني",
      title: "مهندس برمجيات أول",
      company: "Google سابقاً",
      experience: "+12 سنة خبرة",
      bio: "مهندس برمجيات متخصص في تطوير تطبيقات الويب، عمل في شركات عالمية مثل Google و Amazon. يمتلك خبرة واسعة في تدريب وتأهيل المطورين للعمل في الشركات التقنية الكبرى.",
      image: "أ",
    },
    partners: ["Google", "Microsoft", "AWS"],
    highlights: [
      "بناء أكثر من 10 مشاريع حقيقية",
      "شهادة معترف بها في الصناعة",
      "دعم التوظيف والإرشاد المهني",
      "جلسات إرشاد فردية مع الخبراء",
      "الوصول لخدمات المسيرة المهنية",
      "الوصول لشبكة الخريجين الواسعة",
    ],
    targetAudience: [
      "الراغبين في دخول مجال البرمجة",
      "خريجي الجامعات في التخصصات التقنية",
      "المهتمين بتطوير الويب",
      "الباحثين عن تغيير مسارهم المهني",
    ],
    curriculum: [
      {
        week: "الأسبوع 1-2",
        title: "أساسيات الويب",
        topics: ["HTML5 و CSS3", "التصميم المتجاوب", "Git و GitHub", "إعداد بيئة التطوير"],
        details: "ستتعلم أساسيات بناء صفحات الويب وتنسيقها باستخدام HTML و CSS، مع التركيز على التصميم المتجاوب الذي يعمل على جميع الأجهزة.",
      },
      {
        week: "الأسبوع 3-4",
        title: "أساسيات JavaScript",
        topics: ["JavaScript الأساسي", "التعامل مع DOM", "البرمجة غير المتزامنة", "ميزات ES6+"],
        details: "إتقان لغة JavaScript وفهم كيفية التعامل مع صفحات الويب بشكل ديناميكي.",
      },
      {
        week: "الأسبوع 5-7",
        title: "تطوير React",
        topics: ["أساسيات React", "Hooks والحالة", "التوجيه", "تكامل API"],
        details: "تعلم مكتبة React الأكثر شهرة لبناء واجهات المستخدم التفاعلية.",
      },
      {
        week: "الأسبوع 8-10",
        title: "Backend مع Node.js",
        topics: ["أساسيات Node.js", "Express.js", "REST APIs", "المصادقة والتفويض"],
        details: "بناء خوادم الويب والـ APIs باستخدام Node.js و Express.",
      },
      {
        week: "الأسبوع 11-13",
        title: "قواعد البيانات و DevOps",
        topics: ["MongoDB", "PostgreSQL", "Docker", "CI/CD والنشر"],
        details: "التعامل مع قواعد البيانات ونشر التطبيقات على السحابة.",
      },
      {
        week: "الأسبوع 14-16",
        title: "مشروع التخرج",
        topics: ["تطبيق Full-Stack كامل", "العمل الجماعي", "مراجعة الكود", "العرض التقديمي"],
        details: "تطبيق كل ما تعلمته في مشروع حقيقي متكامل.",
      },
    ],
    requirements: [
      "معرفة أساسية باستخدام الحاسوب",
      "الوصول إلى حاسوب محمول أو مكتبي",
      "اتصال إنترنت مستقر",
      "الالتزام بـ 40+ ساعة أسبوعياً",
      "لا يشترط خبرة برمجية سابقة",
      "العمر 18 سنة فأكثر",
    ],
    outcomes: [
      "بناء تطبيقات ويب متكاملة من الصفر",
      "نشر التطبيقات على منصات السحابة",
      "العمل مع قواعد البيانات و APIs",
      "التعاون باستخدام Git workflows",
      "الاستعداد للمقابلات التقنية",
      "الحصول على شهادة معتمدة",
    ],
    faqs: [
      {
        question: "هل أحتاج خبرة برمجية سابقة؟",
        answer: "لا! هذا المعسكر مصمم للمبتدئين تماماً. نبدأ من الأساسيات ونبني مهاراتك تدريجياً حتى تصبح مطوراً محترفاً.",
      },
      {
        question: "ما هو الالتزام الزمني المطلوب؟",
        answer: "توقع تخصيص 40-50 ساعة أسبوعياً، بما في ذلك الجلسات المباشرة والدراسة الذاتية والعمل على المشاريع. المعسكر مكثف ويتطلب التزاماً كاملاً.",
      },
      {
        question: "هل يوجد دعم للتوظيف بعد التخرج؟",
        answer: "نعم! نقدم دعماً شاملاً يتضمن مراجعة السيرة الذاتية، التدريب على المقابلات التقنية، والربط المباشر مع شركائنا في التوظيف من الشركات التقنية الرائدة.",
      },
      {
        question: "ما هي متطلبات القبول؟",
        answer: "يجب أن يكون عمرك 18 سنة فأكثر، ولديك القدرة على الالتزام بجدول المعسكر. سيتم إجراء مقابلة قصيرة للتأكد من استعدادك.",
      },
      {
        question: "هل المعسكر مجاني فعلاً؟",
        answer: "نعم، المعسكر مجاني بالكامل بدعم من شركائنا. لا توجد أي رسوم خفية أو تكاليف إضافية.",
      },
    ],
  },
  {
    id: 2,
    title: "علوم البيانات والذكاء الاصطناعي",
    subtitle: "كن محلل بيانات محترف",
    description:
      "انطلق في عالم علوم البيانات والذكاء الاصطناعي. تعلم تحليل البيانات، تعلم الآلة، والتعلم العميق مع مشاريع حقيقية. هذا المعسكر المكثف سيؤهلك للعمل كمحلل بيانات أو مهندس تعلم آلة في أكبر الشركات التقنية.",
    duration: "20 أسبوع",
    hours: "600 ساعة تدريبية",
    level: "متوسط",
    students: 890,
    startDate: "1 أبريل 2026",
    endDate: "20 أغسطس 2026",
    registrationDeadline: "25 مارس 2026",
    format: "حضوري",
    location: "حرم الرياض",
    language: "العربية والإنجليزية",
    price: "مجاني",
    certificate: "شهادة معتمدة من IBM",
    category: "علوم البيانات",
    color: "from-purple-600 via-purple-700 to-indigo-800",
    instructor: {
      name: "د. سارة الأحمد",
      title: "كبير علماء البيانات",
      company: "IBM سابقاً",
      experience: "+15 سنة خبرة",
      bio: "دكتوراه في علوم الحاسب من MIT، عملت كقائدة لفريق علوم البيانات في IBM. متخصصة في تعلم الآلة والتعلم العميق مع خبرة في تطبيقات الذكاء الاصطناعي في القطاع الصحي والمالي.",
      image: "س",
    },
    partners: ["IBM", "NVIDIA", "Google Cloud"],
    highlights: [
      "شهادة معتمدة من IBM",
      "مشاريع على بيانات حقيقية",
      "تدريب على أحدث أدوات AI",
      "فرص تدريب في شركات شريكة",
      "دعم فني على مدار الساعة",
      "شبكة خريجين عالمية",
    ],
    targetAudience: [
      "خريجي التخصصات العلمية والهندسية",
      "المحللين الراغبين في تطوير مهاراتهم",
      "المبرمجين المهتمين بالذكاء الاصطناعي",
      "الباحثين عن وظائف في مجال البيانات",
    ],
    curriculum: [
      {
        week: "الأسبوع 1-3",
        title: "أساسيات Python للبيانات",
        topics: ["Python المتقدم", "NumPy و Pandas", "تصور البيانات", "الإحصاء التطبيقي"],
        details: "إتقان Python وأدواتها الأساسية لتحليل البيانات والإحصاء.",
      },
      {
        week: "الأسبوع 4-6",
        title: "تحليل البيانات الاستكشافي",
        topics: ["EDA", "تنظيف البيانات", "Feature Engineering", "Visualization المتقدم"],
        details: "تعلم كيفية استكشاف وتنظيف وتحضير البيانات للتحليل.",
      },
      {
        week: "الأسبوع 7-10",
        title: "تعلم الآلة",
        topics: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Scikit-learn"],
        details: "فهم وتطبيق خوارزميات تعلم الآلة المختلفة.",
      },
      {
        week: "الأسبوع 11-14",
        title: "التعلم العميق",
        topics: ["Neural Networks", "CNN", "RNN/LSTM", "TensorFlow و PyTorch"],
        details: "الغوص في عالم التعلم العميق وتطبيقاته.",
      },
      {
        week: "الأسبوع 15-17",
        title: "MLOps والنشر",
        topics: ["Model Deployment", "MLflow", "Docker for ML", "Cloud ML Services"],
        details: "تعلم كيفية نشر نماذج الذكاء الاصطناعي في بيئة الإنتاج.",
      },
      {
        week: "الأسبوع 18-20",
        title: "مشروع التخرج",
        topics: ["مشروع AI متكامل", "العرض للشركات", "Portfolio Building", "التحضير للمقابلات"],
        details: "تطبيق شامل لكل المهارات في مشروع حقيقي.",
      },
    ],
    requirements: [
      "معرفة أساسية بالبرمجة (Python مفضل)",
      "خلفية في الرياضيات والإحصاء",
      "حاسوب بمواصفات جيدة (RAM 16GB+)",
      "الالتزام بدوام كامل",
      "مستوى جيد في اللغة الإنجليزية",
      "شغف بعلوم البيانات",
    ],
    outcomes: [
      "تحليل مجموعات بيانات معقدة",
      "بناء نماذج تعلم الآلة",
      "تطوير حلول التعلم العميق",
      "نشر نماذج AI في الإنتاج",
      "التواصل الفعال لنتائج التحليل",
      "الاستعداد لوظائف علوم البيانات",
    ],
    faqs: [
      {
        question: "ما هي المتطلبات التقنية للالتحاق؟",
        answer: "يُفضل أن يكون لديك معرفة أساسية بالبرمجة وبعض المفاهيم الإحصائية. سنقدم مواد تحضيرية قبل بدء المعسكر.",
      },
      {
        question: "هل أحتاج إلى حاسوب بمواصفات عالية؟",
        answer: "نعم، يُفضل حاسوب بذاكرة RAM 16GB على الأقل. سنوفر أيضاً وصولاً لموارد حوسبة سحابية للتدريبات الثقيلة.",
      },
      {
        question: "ما هي فرص العمل بعد التخرج؟",
        answer: "خريجونا يعملون في شركات مثل STC، أرامكو، SABIC، وشركات ناشئة تقنية. متوسط الراتب للخريجين الجدد يتجاوز 15,000 ريال.",
      },
      {
        question: "هل الشهادة معترف بها دولياً؟",
        answer: "نعم، ستحصل على شهادة معتمدة من IBM بالإضافة لشهادة أكاديمية أصيل.",
      },
    ],
  },
  {
    id: 3,
    title: "الأمن السيبراني",
    subtitle: "احمِ العالم الرقمي",
    description:
      "كن خبيراً في الأمن السيبراني وتعلم حماية الأنظمة والشبكات من التهديدات الإلكترونية. يغطي هذا المعسكر الشامل جميع جوانب الأمن السيبراني من الأساسيات إلى الاختراق الأخلاقي والاستجابة للحوادث.",
    duration: "14 أسبوع",
    hours: "420 ساعة تدريبية",
    level: "متوسط",
    students: 650,
    startDate: "20 أبريل 2026",
    endDate: "26 يوليو 2026",
    registrationDeadline: "15 أبريل 2026",
    format: "هجين",
    location: "حرم الرياض + عبر الإنترنت",
    language: "العربية",
    price: "مجاني",
    certificate: "شهادة CEH معتمدة",
    category: "الأمن السيبراني",
    color: "from-red-600 via-red-700 to-rose-800",
    instructor: {
      name: "م. خالد المطيري",
      title: "خبير أمن سيبراني",
      company: "مستشار أمني مستقل",
      experience: "+10 سنوات خبرة",
      bio: "خبير أمن سيبراني معتمد، حاصل على شهادات CEH, CISSP, OSCP. عمل كمستشار أمني لعدة جهات حكومية وشركات كبرى في المنطقة.",
      image: "خ",
    },
    partners: ["EC-Council", "Kaspersky", "Cisco"],
    highlights: [
      "شهادة CEH معتمدة",
      "مختبرات اختراق حقيقية",
      "تدريب على أحدث أدوات الحماية",
      "محاكاة هجمات حقيقية",
      "التحضير لشهادات دولية",
      "فرص عمل في القطاع الحكومي",
    ],
    targetAudience: [
      "مسؤولي الشبكات والأنظمة",
      "المهتمين بالأمن السيبراني",
      "خريجي تقنية المعلومات",
      "الراغبين في تغيير مسارهم للأمن",
    ],
    curriculum: [
      {
        week: "الأسبوع 1-2",
        title: "أساسيات الأمن السيبراني",
        topics: ["مفاهيم الأمن", "أنواع التهديدات", "الشبكات والبروتوكولات", "Linux الأساسي"],
        details: "فهم أساسيات الأمن السيبراني والشبكات.",
      },
      {
        week: "الأسبوع 3-5",
        title: "أمن الشبكات",
        topics: ["Firewalls", "IDS/IPS", "VPN", "Network Monitoring"],
        details: "تعلم تأمين الشبكات واكتشاف التهديدات.",
      },
      {
        week: "الأسبوع 6-8",
        title: "الاختراق الأخلاقي",
        topics: ["Reconnaissance", "Vulnerability Assessment", "Exploitation", "Post-Exploitation"],
        details: "تعلم منهجية الاختراق الأخلاقي.",
      },
      {
        week: "الأسبوع 9-11",
        title: "أمن التطبيقات والويب",
        topics: ["OWASP Top 10", "Web App Security", "Secure Coding", "API Security"],
        details: "حماية التطبيقات من الثغرات الأمنية.",
      },
      {
        week: "الأسبوع 12-14",
        title: "الاستجابة للحوادث والتحقيق الجنائي",
        topics: ["Incident Response", "Digital Forensics", "Malware Analysis", "SOC Operations"],
        details: "التعامل مع الحوادث الأمنية والتحقيق فيها.",
      },
    ],
    requirements: [
      "معرفة أساسية بالشبكات",
      "خبرة في استخدام Linux",
      "فهم أساسيات البرمجة",
      "اجتياز المقابلة الأمنية",
      "الالتزام بميثاق الأخلاقيات",
      "العمر 21 سنة فأكثر",
    ],
    outcomes: [
      "إجراء اختبارات الاختراق",
      "تحليل الثغرات الأمنية",
      "تأمين الشبكات والأنظمة",
      "الاستجابة للحوادث الأمنية",
      "التحضير لشهادة CEH",
      "العمل في مراكز العمليات الأمنية",
    ],
    faqs: [
      {
        question: "هل هناك متطلبات أمنية للالتحاق؟",
        answer: "نعم، يجب اجتياز فحص أمني بسيط والالتزام بميثاق الأخلاقيات الخاص بالاختراق الأخلاقي.",
      },
      {
        question: "هل سأحصل على شهادة CEH؟",
        answer: "نعم، المعسكر يُعدك لاختبار CEH وتكلفة الاختبار مشمولة.",
      },
      {
        question: "ما هي فرص العمل في هذا المجال؟",
        answer: "الطلب على خبراء الأمن السيبراني في تزايد مستمر. خريجونا يعملون في الجهات الحكومية والبنوك والشركات الكبرى.",
      },
    ],
  },
  {
    id: 4,
    title: "تطوير تطبيقات الجوال",
    subtitle: "أنشئ تطبيقات iOS و Android",
    description:
      "تعلم تطوير تطبيقات الجوال لنظامي iOS و Android باستخدام Flutter و React Native. ستبني تطبيقات حقيقية ونشرها على متاجر التطبيقات.",
    duration: "14 أسبوع",
    hours: "420 ساعة تدريبية",
    level: "مبتدئ",
    students: 780,
    startDate: "1 مايو 2026",
    endDate: "7 أغسطس 2026",
    registrationDeadline: "25 أبريل 2026",
    format: "عن بعد",
    location: "عبر الإنترنت",
    language: "العربية",
    price: "مجاني",
    certificate: "شهادة معتمدة",
    category: "تطوير التطبيقات",
    color: "from-green-600 via-green-700 to-emerald-800",
    instructor: {
      name: "م. نورة السبيعي",
      title: "مطورة تطبيقات جوال",
      company: "Careem سابقاً",
      experience: "+8 سنوات خبرة",
      bio: "مطورة تطبيقات جوال محترفة، عملت في Careem على تطبيقات ملايين المستخدمين. متخصصة في Flutter و React Native.",
      image: "ن",
    },
    partners: ["Google", "Apple", "Flutter"],
    highlights: [
      "تطوير لـ iOS و Android معاً",
      "نشر تطبيقك على المتاجر",
      "مشاريع تطبيقات حقيقية",
      "تصميم واجهات المستخدم",
      "التكامل مع APIs",
      "دعم تقني مستمر",
    ],
    targetAudience: [
      "المهتمين بتطوير التطبيقات",
      "مطوري الويب الراغبين في التوسع",
      "رواد الأعمال بأفكار تطبيقات",
      "الطلاب والخريجين الجدد",
    ],
    curriculum: [
      {
        week: "الأسبوع 1-2",
        title: "أساسيات Dart و Flutter",
        topics: ["لغة Dart", "Flutter Basics", "Widgets", "State Management"],
        details: "تعلم أساسيات Flutter وبناء أول تطبيق.",
      },
      {
        week: "الأسبوع 3-5",
        title: "واجهات المستخدم المتقدمة",
        topics: ["Custom Widgets", "Animations", "Responsive Design", "Themes"],
        details: "إنشاء واجهات مستخدم جذابة واحترافية.",
      },
      {
        week: "الأسبوع 6-8",
        title: "إدارة الحالة والبيانات",
        topics: ["Provider/Riverpod", "Local Storage", "API Integration", "Firebase"],
        details: "التعامل مع البيانات والحالة في التطبيقات.",
      },
      {
        week: "الأسبوع 9-11",
        title: "ميزات التطبيقات المتقدمة",
        topics: ["Push Notifications", "Maps & Location", "Camera & Media", "Payments"],
        details: "إضافة ميزات متقدمة للتطبيقات.",
      },
      {
        week: "الأسبوع 12-14",
        title: "النشر ومشروع التخرج",
        topics: ["App Store Deployment", "Google Play", "CI/CD", "مشروع متكامل"],
        details: "نشر تطبيقك على المتاجر.",
      },
    ],
    requirements: [
      "معرفة أساسية بالبرمجة",
      "حاسوب بمواصفات جيدة",
      "جهاز للاختبار (هاتف ذكي)",
      "اتصال إنترنت مستقر",
      "الالتزام بـ 30+ ساعة أسبوعياً",
    ],
    outcomes: [
      "بناء تطبيقات iOS و Android",
      "تصميم واجهات مستخدم احترافية",
      "التكامل مع الخدمات السحابية",
      "نشر التطبيقات على المتاجر",
      "portfolio من التطبيقات الحقيقية",
    ],
    faqs: [
      {
        question: "هل أحتاج جهاز Mac لتطوير iOS؟",
        answer: "لتطوير Flutter، يمكنك البدء على أي نظام. لكن للنشر على App Store ستحتاج Mac. سنوفر حلولاً بديلة للمشاركين.",
      },
      {
        question: "أيهما أفضل Flutter أم React Native؟",
        answer: "كلاهما ممتاز. نركز على Flutter لكونه أسهل للمبتدئين وله مستقبل واعد.",
      },
    ],
  },
  {
    id: 5,
    title: "الحوسبة السحابية AWS",
    subtitle: "أتقن خدمات أمازون السحابية",
    description:
      "احترف AWS وكن مهندس سحابة معتمد. تعلم تصميم وإدارة البنية التحتية السحابية مع التحضير لشهادات AWS المعتمدة.",
    duration: "12 أسبوع",
    hours: "360 ساعة تدريبية",
    level: "متوسط",
    students: 520,
    startDate: "15 مايو 2026",
    endDate: "7 أغسطس 2026",
    registrationDeadline: "10 مايو 2026",
    format: "هجين",
    location: "حرم الرياض + عبر الإنترنت",
    language: "العربية والإنجليزية",
    price: "مجاني",
    certificate: "AWS Solutions Architect",
    category: "الحوسبة السحابية",
    color: "from-orange-500 via-orange-600 to-amber-700",
    instructor: {
      name: "م. فهد العتيبي",
      title: "مهندس سحابة أول",
      company: "AWS سابقاً",
      experience: "+9 سنوات خبرة",
      bio: "مهندس سحابة معتمد من AWS، عمل في أمازون كمهندس حلول. يمتلك خبرة واسعة في تصميم وتنفيذ البنى التحتية السحابية للشركات الكبرى.",
      image: "ف",
    },
    partners: ["AWS", "Amazon", "HashiCorp"],
    highlights: [
      "التحضير لشهادة AWS SAA",
      "مختبرات عملية على AWS",
      "رصيد AWS مجاني للتدريب",
      "مشاريع بنية تحتية حقيقية",
      "Infrastructure as Code",
      "DevOps و CI/CD",
    ],
    targetAudience: [
      "مهندسي الشبكات والأنظمة",
      "المطورين الراغبين في تعلم السحابة",
      "مديري تقنية المعلومات",
      "الراغبين في شهادات AWS",
    ],
    curriculum: [
      {
        week: "الأسبوع 1-2",
        title: "أساسيات AWS",
        topics: ["AWS Overview", "IAM", "EC2", "VPC"],
        details: "فهم أساسيات AWS وإدارة الهوية والشبكات.",
      },
      {
        week: "الأسبوع 3-4",
        title: "التخزين وقواعد البيانات",
        topics: ["S3", "EBS", "RDS", "DynamoDB"],
        details: "إتقان خدمات التخزين وقواعد البيانات.",
      },
      {
        week: "الأسبوع 5-7",
        title: "الحوسبة والحاويات",
        topics: ["Lambda", "ECS/EKS", "Auto Scaling", "Load Balancing"],
        details: "تعلم خدمات الحوسبة المختلفة.",
      },
      {
        week: "الأسبوع 8-10",
        title: "DevOps على AWS",
        topics: ["CodePipeline", "CloudFormation", "Terraform", "Monitoring"],
        details: "أتمتة البنية التحتية و CI/CD.",
      },
      {
        week: "الأسبوع 11-12",
        title: "الأمان والتحضير للشهادة",
        topics: ["AWS Security", "Best Practices", "Cost Optimization", "Exam Prep"],
        details: "تأمين البنية التحتية والتحضير للاختبار.",
      },
    ],
    requirements: [
      "معرفة بأساسيات الشبكات",
      "خبرة في Linux",
      "فهم أساسيات البرمجة",
      "حساب AWS (سيتم توفير رصيد)",
      "مستوى جيد في الإنجليزية",
    ],
    outcomes: [
      "تصميم بنى تحتية سحابية",
      "إدارة خدمات AWS المختلفة",
      "أتمتة البنية التحتية",
      "تحسين التكاليف والأداء",
      "الحصول على شهادة AWS SAA",
    ],
    faqs: [
      {
        question: "هل تكلفة خدمات AWS مشمولة؟",
        answer: "نعم، سيحصل كل مشارك على رصيد AWS كافٍ للتدريبات والمشاريع.",
      },
      {
        question: "هل اختبار الشهادة مشمول؟",
        answer: "تكلفة اختبار AWS Solutions Architect Associate مشمولة للمتفوقين.",
      },
    ],
  },
];

export default function BootcampDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);

  const bootcamp = bootcampsData.find((b) => b.id === id);

  if (!bootcamp) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">المعسكر غير موجود</h1>
        <p className="text-muted-foreground mb-8">عذراً، لم نتمكن من العثور على المعسكر المطلوب.</p>
        <Button asChild>
          <Link href="/bootcamps">
            <ArrowLeft className="w-4 h-4 mr-2" />
            العودة للمعسكرات
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${bootcamp.color} text-white py-16`}>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white">الرئيسية</Link>
              <span>/</span>
              <Link href="/bootcamps" className="hover:text-white">المعسكرات</Link>
              <span>/</span>
              <span className="text-white">{bootcamp.title}</span>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-white/20">{bootcamp.category}</Badge>
                  <Badge className="bg-white/20">{bootcamp.level}</Badge>
                  <Badge className="bg-white/20">{bootcamp.format}</Badge>
                  <Badge className="bg-green-500 text-white">التسجيل مفتوح</Badge>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {bootcamp.title}
                </h1>
                <p className="text-xl text-white/80 mb-6">
                  {bootcamp.subtitle}
                </p>
                <p className="text-white/70 mb-8 leading-relaxed">
                  {bootcamp.description}
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white/10 rounded-xl p-4">
                    <Clock className="w-6 h-6 mb-2" />
                    <div className="text-sm text-white/60">المدة</div>
                    <div className="font-semibold">{bootcamp.duration}</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <Calendar className="w-6 h-6 mb-2" />
                    <div className="text-sm text-white/60">تاريخ البدء</div>
                    <div className="font-semibold">{bootcamp.startDate}</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <MapPin className="w-6 h-6 mb-2" />
                    <div className="text-sm text-white/60">النمط</div>
                    <div className="font-semibold">{bootcamp.format}</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <GraduationCap className="w-6 h-6 mb-2" />
                    <div className="text-sm text-white/60">الشهادة</div>
                    <div className="font-semibold">{bootcamp.certificate}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" variant="secondary" className="text-lg" asChild>
                    <Link href="/register">
                      سجل الآن - مجاناً
                      <ArrowLeft className="w-5 h-5 mr-2" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    <Play className="w-5 h-5 ml-2" />
                    شاهد الجلسة التعريفية
                  </Button>
                  <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                    <Share2 className="w-5 h-5 ml-2" />
                    مشاركة
                  </Button>
                </div>
              </div>

              {/* Sidebar Quick Info */}
              <div className="hidden lg:block">
                <Card className="bg-white/10 border-white/20 text-white">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5" />
                      <div>
                        <div className="text-sm text-white/60">ساعات التدريب</div>
                        <div className="font-semibold">{bootcamp.hours}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5" />
                      <div>
                        <div className="text-sm text-white/60">المسجلون</div>
                        <div className="font-semibold">+{bootcamp.students} متدرب</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5" />
                      <div>
                        <div className="text-sm text-white/60">لغة التدريب</div>
                        <div className="font-semibold">{bootcamp.language}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5" />
                      <div>
                        <div className="text-sm text-white/60">آخر موعد للتسجيل</div>
                        <div className="font-semibold">{bootcamp.registrationDeadline}</div>
                      </div>
                    </div>
                    <hr className="border-white/20" />
                    <div className="text-center">
                      <div className="text-sm text-white/60 mb-1">السعر</div>
                      <div className="text-3xl font-bold text-green-400">{bootcamp.price}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Strip */}
      {bootcamp.partners && bootcamp.partners.length > 0 && (
        <section className="py-4 bg-slate-100 border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <span className="text-sm text-muted-foreground">بالشراكة مع:</span>
              {bootcamp.partners.map((partner, index) => (
                <span key={index} className="font-semibold text-slate-700">{partner}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Content */}
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="w-full justify-start mb-8 flex-wrap h-auto gap-2">
                    <TabsTrigger value="overview" className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      نظرة عامة
                    </TabsTrigger>
                    <TabsTrigger value="curriculum" className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      المنهج
                    </TabsTrigger>
                    <TabsTrigger value="instructor" className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      المدرب
                    </TabsTrigger>
                    <TabsTrigger value="faq" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      الأسئلة الشائعة
                    </TabsTrigger>
                  </TabsList>

                  {/* Overview Tab */}
                  <TabsContent value="overview" className="space-y-8">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="w-5 h-5 text-primary" />
                          عن هذا المعسكر
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{bootcamp.description}</p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                          مميزات البرنامج
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {bootcamp.highlights.map((highlight, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          الفئة المستهدفة
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {bootcamp.targetAudience.map((audience, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-primary rounded-full" />
                              <span className="text-muted-foreground">{audience}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Award className="w-5 h-5 text-primary" />
                          ماذا ستتعلم
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {bootcamp.outcomes.map((outcome, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                                {index + 1}
                              </div>
                              <span>{outcome}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Laptop className="w-5 h-5 text-primary" />
                          المتطلبات
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {bootcamp.requirements.map((req, index) => (
                            <li key={index} className="flex items-center gap-3 text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Curriculum Tab */}
                  <TabsContent value="curriculum" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>منهج الدورة - {bootcamp.duration}</CardTitle>
                        <p className="text-muted-foreground">{bootcamp.hours}</p>
                      </CardHeader>
                      <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                          {bootcamp.curriculum.map((module, index) => (
                            <AccordionItem key={index} value={`module-${index}`}>
                              <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center gap-4 text-right">
                                  <Badge variant="secondary" className="font-normal">
                                    {module.week}
                                  </Badge>
                                  <span className="font-semibold">{module.title}</span>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="pr-4 space-y-4">
                                  <p className="text-muted-foreground">{module.details}</p>
                                  <div className="flex flex-wrap gap-2">
                                    {module.topics.map((topic, i) => (
                                      <Badge key={i} variant="outline">
                                        {topic}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Instructor Tab */}
                  <TabsContent value="instructor" className="space-y-6">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="w-32 h-32 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center text-white text-5xl font-bold flex-shrink-0">
                            {bootcamp.instructor.image}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-1">{bootcamp.instructor.name}</h3>
                            <p className="text-primary font-medium text-lg">{bootcamp.instructor.title}</p>
                            <p className="text-muted-foreground mb-2">{bootcamp.instructor.company}</p>
                            <Badge variant="secondary" className="mb-4">{bootcamp.instructor.experience}</Badge>
                            <p className="text-muted-foreground leading-relaxed">{bootcamp.instructor.bio}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* FAQ Tab */}
                  <TabsContent value="faq" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>الأسئلة الشائعة</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                          {bootcamp.faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`faq-${index}`}>
                              <AccordionTrigger className="text-right hover:no-underline">
                                {faq.question}
                              </AccordionTrigger>
                              <AccordionContent>
                                <p className="text-muted-foreground pr-4">{faq.answer}</p>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Right Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Registration Card */}
                  <Card className="border-2 border-primary shadow-lg">
                    <CardHeader className="bg-primary/5">
                      <CardTitle className="text-center">سجل الآن</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4">
                      <div className="text-center mb-6">
                        <div className="text-sm text-muted-foreground mb-1">السعر</div>
                        <div className="text-4xl font-bold text-green-600">{bootcamp.price}</div>
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-muted-foreground">المدة</span>
                          <span className="font-semibold">{bootcamp.duration}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-muted-foreground">تاريخ البدء</span>
                          <span className="font-semibold">{bootcamp.startDate}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-muted-foreground">تاريخ الانتهاء</span>
                          <span className="font-semibold">{bootcamp.endDate}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-muted-foreground">النمط</span>
                          <span className="font-semibold">{bootcamp.format}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-muted-foreground">المستوى</span>
                          <span className="font-semibold">{bootcamp.level}</span>
                        </div>
                        <div className="flex justify-between py-2">
                          <span className="text-muted-foreground">الشهادة</span>
                          <span className="font-semibold text-primary">{bootcamp.certificate}</span>
                        </div>
                      </div>

                      <div className="pt-4 space-y-3">
                        <Button className="w-full" size="lg" asChild>
                          <Link href="/register">
                            سجل الآن
                            <ArrowLeft className="w-4 h-4 mr-2" />
                          </Link>
                        </Button>
                        <Button variant="outline" className="w-full" size="lg">
                          <Heart className="w-4 h-4 ml-2" />
                          أضف للمفضلة
                        </Button>
                      </div>

                      <p className="text-xs text-center text-muted-foreground pt-2">
                        آخر موعد للتسجيل: {bootcamp.registrationDeadline}
                      </p>
                    </CardContent>
                  </Card>

                  {/* What's Included */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">ما يتضمنه البرنامج</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Play className="w-5 h-5 text-primary" />
                        <span className="text-sm">جلسات تفاعلية مباشرة</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <span className="text-sm">مواد ومصادر الدورة</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="text-sm">شهادة إتمام معتمدة</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-5 h-5 text-primary" />
                        <span className="text-sm">خدمات الدعم الوظيفي</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-primary" />
                        <span className="text-sm">مجتمع الخريجين</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-primary" />
                        <span className="text-sm">وصول مدى الحياة للمحتوى</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Share */}
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-3">شارك هذا المعسكر</p>
                        <div className="flex justify-center gap-2">
                          <Button variant="outline" size="icon">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-16 bg-gradient-to-r ${bootcamp.color} text-white`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل أنت مستعد لبدء رحلتك؟
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            انضم لأكثر من {bootcamp.students}+ متدرب سجلوا في هذا المعسكر. المقاعد محدودة!
          </p>
          <Button size="lg" variant="secondary" className="text-lg" asChild>
            <Link href="/register">
              سجل الآن - مجاناً
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
