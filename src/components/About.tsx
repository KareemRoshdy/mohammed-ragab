import { HandHeart, Rocket, Sparkles } from "lucide-react";
import { Container } from "./ui/Container";
import Image from "next/image";

const About = () => {
  return (
    <section id="about" className="py-40 relative overflow-hidden">
      <Container>
        <div className="relative z-10 flex items-center flex-col md:flex-row ">
          {/* Background Blurs */}
          <div className="absolute top-1/6 right-0 w-[350px] h-[350px] bg-primary/30 rounded-full blur-[120px] -z-1"></div>
          <div className="absolute bottom-1/4 left-0 w-[320px] h-[320px] bg-primary/20 rounded-full blur-[110px] -z-1"></div>
          <Container className="w-full md:w-1/2">
            <div className="w-full mb-16 ">
              <h2 className="text-3xl font-bold leading-[1.4] text-gradient sm:text-4xl mb-4">
                من نحن
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                نحن فريق متخصص في خدمات التوظيف وإدارة المواهب، نعمل على مساعدة
                الشركات في استقطاب أفضل الكفاءات، ومساندة الباحثين عن عمل في
                الوصول إلى الفرص المناسبة لمهاراتهم وخبراتهم.
              </p>

              <div className="mt-7 flex items-center gap-10">
                <div className="flex items-center justify-center gap-2 flex-col">
                  <Sparkles className="size-8 text-indigo-400" />
                  <h2 className="text-xl">الجودة</h2>
                </div>
                <div className="flex items-center justify-center gap-2 flex-col">
                  <Rocket className="size-8 text-indigo-400" />
                  <h2 className="text-xl">الابتكار</h2>
                </div>
                <div className="flex items-center justify-center gap-2 flex-col">
                  <HandHeart className="size-8 text-indigo-400" />
                  <h2 className="text-xl">النزاهة</h2>
                </div>
              </div>
            </div>
          </Container>

          <Container className="w-full md:w-1/2">
            <Image
              src="/team-meeting.png"
              alt="فريق العمل"
              width={600}
              height={400}
              className="w-full rounded-lg"
            />
          </Container>
        </div>
      </Container>
    </section>
  );
};

export default About;
