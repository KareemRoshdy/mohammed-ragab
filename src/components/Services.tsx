// components/ServicesSection.tsx
import { Code, BarChart, Rocket, PenTool } from 'lucide-react'; // أمثلة للأيقونات

const services = [
    { title: "حلول تقنية", icon: Code, desc: "تطوير برمجيات مخصصة..." },
    { title: "استشارات", icon: BarChart, desc: "تحليل استراتيجي لعملك..." },
    { title: "تسويق رقمي", icon: Rocket, desc: "حملات إعلانية مبتكرة..." },
    { title: "إدارة مشاريع", icon: PenTool, desc: "تنفيذ فعال للمشاريع..." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16">
          <span className="text-gradient">خدماتنا</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            // البطاقة
            <div key={index} className="group relative p-[2px] rounded-2xl bg-gradient-to-b from-white/10 to-white/5 overflow-hidden hover:shadow-glow transition-all duration-500">
              {/* تأثير الحدود المتدرجة عند التحويم */}
              <div className="absolute inset-0 bg-main-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
              
              {/* محتوى البطاقة الداخلي */}
              <div className="bg-darkBg/90 h-full p-8 rounded-2xl flex flex-col items-center text-center backdrop-blur-sm">
                <div className="p-4 bg-white/5 rounded-full mb-6 text-primaryBlue group-hover:text-primaryPurple transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-6">{service.desc}</p>
                
                 {/* زر صغير متوهج */}
                <button className="mt-auto px-4 py-2 text-sm border border-white/20 rounded-full group-hover:bg-main-gradient group-hover:border-transparent transition-all duration-300">
                    اكتشف
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;