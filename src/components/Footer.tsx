import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { Video, Twitter, Github, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Video className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">VidMaxx</span>
            </Link>
            <p className="max-w-sm text-gray-400 leading-relaxed mb-6">
              Empowering creators and brands to dominate social media with AI-driven video generation and intelligent scheduling. Focus on growth, we handle the rest.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                <Link key={i} href="#" className="p-2 rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Product</h3>
            <ul className="space-y-4">
              {["Features", "Integrations", "Pricing", "Changelog", "Docs"].map((item) => (
                 <li key={item}>
                   <Link href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">{item}</Link>
                 </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Company</h3>
            <ul className="space-y-4">
               {["About Us", "Careers", "Blog", "Contact", "Privacy Policy"].map((item) => (
                 <li key={item}>
                   <Link href="#" className="text-gray-400 hover:text-indigo-400 transition-colors">{item}</Link>
                 </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} VidMaxx Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-gray-400">Terms of Service</Link>
            <Link href="#" className="hover:text-gray-400">Privacy Policy</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
