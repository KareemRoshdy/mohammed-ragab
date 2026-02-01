import { ArrowRight } from "lucide-react";
import { Container } from "./ui/Container";

const milestones = [
  {
    year: "2010",
    text: "بدأت رحلتنا في تقديم الحلول المتكاملة لبناء مستقبل أفضل.",
  },
  { year: "2015", text: "توسعنا في تقديم الخدمات لتشمل قطاعات أكبر في السوق." },
  { year: "2020", text: "التحول الرقمي الكامل وتقديم حلول ذكية للمستقبل." },
  { year: "2022", text: "الريادة في الابتكار والتميز على المستوى الإقليمي." },
  { year: "2024", text: "استشراف المستقبل بحلول مستدامة وخبرات عالمية." },
];

const Timeline = () => {
  return (
    <section className="py-20">
      <Container>
        <div>
          {/* العنوان */}
          <h2 className="text-3xl font-bold text-gradient mb-20 text-right pr-4">
            لمحة عنا
          </h2>

          {/* حاوية الجدول الزمني - تمكين التمرير الأفقي في الموبايل */}
          <Container>
            <div className="relative hidden md:flex w-full  items-center overflow-x-auto pb-10 no-scrollbar">
              {/* الخط الأفقي الرئيسي */}
              <div className="absolute top-1/2 right-0 w-full h-[2px] bg-primary ">
                <ArrowRight className="absolute text-primary -top-[11px] -right-1" />
              </div>

              <div className="flex justify-between w-full min-w-[800px] relative">
                {milestones.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center relative flex-1"
                  >
                    {/* النص التعريفي (فوق الخط) */}
                    <div className="mb-5 h-20 text-center px-4">
                      <p className="text-xs md:text-sm text-gray-500 max-w-[150px] leading-relaxed border-r border-gray-300 pr-2">
                        {item.text}
                      </p>
                    </div>

                    {/* النقطة (على الخط) */}
                    <div className="relative z-10 w-4 h-4 bg-primary rounded-full mb-1.5"></div>

                    {/* السنة (تحت الخط) */}
                    <div className="mt-6">
                      <span className="text-lg font-bold text-white">
                        {item.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>

          <Container>
            <div className="grid xs:grid-cols-1 grid-cols-2 gap-y-10 gap-x-4 w-full md:hidden">
              {milestones.map((item, index) => (
                <div key={index} className="relative">
                  <div>
                    <span className="text-lg font-bold text-white">
                      {item.year}
                    </span>
                  </div>

                  <div className="mb-1 h-20 text-center w-full">
                    <p className="text-xs sm:text-sm text-gray-500 max-w-[150px] leading-relaxed border-r border-gray-300 pr-2 relative">
                      {item.text}
                    </p>
                    {/* النقطة (على الخط) */}
                    <div className="absolute top-7 -right-2 z-10 w-4 h-4 bg-primary rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </Container>
    </section>
  );
};

export default Timeline;
