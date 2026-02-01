import { Container } from "@/components/ui/Container";
import {
  Wand2,
  CalendarClock,
  Share2,
  Mail,
  Zap,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "إنشاء الفيديو بالذكاء الاصطناعي",
    description:
      "حوّل عبارات نصية بسيطة إلى مقاطع فيديو قصيرة وجذابة مع تعليقات صوتية واقعية وصور ديناميكية.",
  },
  {
    icon: CalendarClock,
    title: "الجدولة الذكية",
    description:
      "خطط لجدول المحتوى الخاص بك لعدة أشهر مقدمًا. يحدد الذكاء الاصطناعي لدينا أفضل وقت للنشر لتحقيق أقصى قدر من التفاعل.",
  },
  {
    icon: Share2,
    title: "المزامنة متعددة المنصات",
    description:
      "بنقرة واحدة، انشر محتواك على يوتيوب شورتس، انستجرام ريلز، وتيك توك في نفس الوقت.",
  },
  {
    icon: Mail,
    title: "حملات البريد الإلكتروني",
    description:
      "أضف مقاطع الفيديو الذكية مباشرة إلى رسائل البريد الإلكتروني الإخبارية لزيادة معدلات النقر بشكل كبير.",
  },
  {
    icon: Zap,
    title: "التعليقات النصية الفورية",
    description:
      "أنشئ تعليقات نصية دقيقة ومتحركة تلقائيًا تبقي المشاهدين منجذبين من الثانية الأولى.",
  },
  {
    icon: BarChart3,
    title: "تحليلات النمو",
    description:
      "تتبع الأداء عبر جميع المنصات في لوحة تحكم واحدة. قِس ما يهم حقًا.",
  },
];

export function Features() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] z-0"></div>
      <div className="absolute bottom-3 left-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[100px] z-0"></div>

      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
            كل ما تحتاج إليه لتحقيق
            <span className="text-indigo-400"> الانتشار الواسع</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            منصة متكاملة تجمع بين أحدث تقنيات الذكاء الاصطناعي وأدوات الجدولة
            المتقدمة لتمنحك ميزة تنافسية حقيقية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 z-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-white/5 bg-white/2 hover:bg-white/4 transition-all hover:border-indigo-500/20 z-10"
            >
              <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400 group-hover:text-indigo-300 group-hover:bg-indigo-500/20 transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gradient mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
