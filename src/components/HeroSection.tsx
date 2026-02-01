// components/HeroSection.tsx
import Image from "next/image";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 lg:pt-48 overflow-hidden"
    >
      {/* عناصر خلفية إضافية لتعزيز التوهج (اختياري) */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primaryPurple/30 rounded-full filter blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primaryTeal/20 rounded-full filter blur-[100px] -z-10"></div>

      <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center">
        {/* النص - يمين */}
        <div className="w-full lg:w-1/2 text-center lg:text-right mt-12 lg:mt-0 z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            الريادة في تقديم حلول
            <br />
            {/* تطبيق كلاس النص المتدرج */}
            <span className="text-gradient">متكاملة للمستقبل</span>
          </h1>
          <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
            نساعد الشركات على تبني أحدث التقنيات الرقمية لتحقيق نمو مستدام
            ومواكبة تحديات المستقبل.
          </p>
          <div>
            <button className="px-8 py-4 bg-main-gradient text-white rounded-full font-bold text-lg hover:shadow-glow hover:scale-105 transition-all duration-300">
              اكتشف خدماتنا
            </button>
          </div>
        </div>

        {/* الصورة - يسار */}
        <div className="w-full lg:w-1/2 relative z-10">
          {/* حاوية الصورة مع تأثير توهج حولها */}
          <div className="relative w-full max-w-lg mx-auto">
            {/* توهج خلف الصورة */}
            <div className="absolute inset-0 bg-main-gradient blur-[60px] opacity-30 rounded-full -z-10 animate-pulse"></div>
            {/* ضع صورة فريقك هنا في مجلد public */}
            <Image
              src="/team-meeting.png" // استبدل هذا بمسار صورتك الحقيقية
              alt="فريق العمل"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl relative z-10 drop-shadow-2xl"
              priority
            />

            {/* مثال على العناصر المضيئة "خطوط" */}
            <div className="absolute top-1/2 -left-20 w-full h-1 bg-linear-to-r from-transparent via-primaryBlue to-transparent opacity-50 rotate-45"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
