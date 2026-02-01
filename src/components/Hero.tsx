import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-32">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse-slow [animation-delay:2s]" />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-900/20 px-4 py-1.5 text-sm font-medium text-indigo-300 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            نربط الكفاءات بالفرص المناسبة
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tighter text-white sm:text-6xl md:text-6xl lg:text-7xl mb-6 leading-[1.4]">
            الريادة في تقديم حلول
            <br />
            <span className="text-gradient">متكاملة للمستقبل</span>
          </h1>

          <p className="max-w-2xl text-lg text-gray-400 mb-10 md:text-xl leading-relaxed">
            الريادة في تقديم الحلول المتكاملة للمستقبل
          </p>

          <div className="flex flex-col w-full sm:w-auto sm:flex-row items-center gap-4 mb-16">
            <Button
              variant="glow"
              size="lg"
              className="w-full sm:w-auto h-14 text-lg px-8"
            >
              <ArrowRight className="ml-2 h-5 w-5" />
              اكتشف خدماتنا
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-14 text-lg border-white/10 bg-white/5 hover:bg-white/10 text-white"
            >
              <Play className="ml-2 h-5 w-5 fill-current" /> شاهد العرض
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-col gap-4 items-center">
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              تبسيط عملية إنشاء المحتوى لـ
            </p>
            <div className="flex items-center justify-center gap-2 md:gap-8 grayscale opacity-50">
              {/* Simple Text Placeholders for Brands or Platform Icons */}
              {[
                "يوتيوب شورتس",
                "انستجرام ريلز",
                "تيك توك",
                "حملات البريد الإلكتروني",
              ].map((platform) => (
                <div
                  key={platform}
                  className="flex items-center gap-2 text-gray-400 font-semibold text-xs md:text-base"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-500" />{" "}
                  {platform}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
