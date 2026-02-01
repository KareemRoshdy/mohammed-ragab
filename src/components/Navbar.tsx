// import Link from "next/link"
// import { Button } from "@/components/ui/Button"
// import { Container } from "@/components/ui/Container"
// import { Video } from "lucide-react"

// export function Navbar() {
//   return (
//     <header className="fixed top-0 left-0 z-50 w-full glass-nav transition-all duration-300">
//       <Container>
//         <div className="flex h-16 items-center justify-between">
//           <Link href="/" className="flex items-center gap-2 group">
//             <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 transition-transform group-hover:scale-105">
//               <Video className="h-5 w-5" />
//             </div>
//             <span className="text-xl font-bold tracking-tight text-white">VidMaxx</span>
//           </Link>
          
//           <nav className="hidden md:flex items-center gap-8">
//             {["Features", "How it Works", "Pricing", "Enterprise"].map((item) => (
//               <Link
//                 key={item}
//                 href={`#${item.toLowerCase().replace(" ", "-")}`}
//                 className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
//               >
//                 {item}
//               </Link>
//             ))}
//           </nav>

//           <div className="flex items-center gap-4">
//             <Link href="/login" className="hidden text-sm font-medium text-gray-300 transition-colors hover:text-white sm:block">
//               Log in
//             </Link>
//             <Button variant="glow" size="sm">
//               Get Started
//             </Button>
//           </div>
//         </div>
//       </Container>
//     </header>
//   )
// }

// components/Navbar.tsx
import Link from 'next/link';
import { Menu } from 'lucide-react'; // أيقونة للقائمة في الموبايل
import { Button } from './ui/Button';

const Navbar = () => {
  const navLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "من نحن", href: "#about" },
    { name: "خدماتنا", href: "#services" },
    { name: "عملاؤنا", href: "#clients" },
    { name: "اتصل بنا", href: "#contact" },
  ];

  return (
    // استخدام backdrop-blur للتأثير الزجاجي
    <nav className="fixed top-0 left-0 right-0 z-50 bg-darkBg/50 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* الشعار - يمين */}
        <div className="text-2xl font-bold text-gradient">
           شركة الأفق
        </div>

        {/* الروابط - وسط (للشاشات الكبيرة) */}
        <div className="hidden md:flex items-center space-x-8 space-x-reverse">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-semibold mx-5"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* زر إجراء - يسار */}
        <div className="hidden md:block">
            {/* زر بتدرج لوني */}
          <Button className="px-6 py-2 bg-main-gradient text-white rounded-full font-semibold transition-all duration-300"
          variant='outline'
          >
            اطلب استشارة
          </Button>
        </div>

         {/* زر القائمة للموبايل */}
        <div className="md:hidden">
            <Menu className="text-white cursor-pointer" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;