"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function ContactUs() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <Container>
        {/* Background Blurs */}
        <div className="absolute top-1/6 right-0 w-[400px] h-[400px] bg-primary/30 rounded-full blur-[120px] z-0"></div>
        <div className="absolute bottom-1/4 left-0 w-[320px] h-[320px] bg-primary/20 rounded-full blur-[110px] z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="p-8 rounded-2xl border border-white/5 bg-white/2 z-10">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-300"
                  >
                    الاسم
                  </label>
                  <Input
                    id="name"
                    placeholder="اسمك الكريم"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-indigo-500/20 mt-2"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-300"
                  >
                    رقم الهاتف
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="05xxxxxxxx"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-indigo-500/20 mt-2"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-300"
                >
                  البريد الإلكتروني
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-indigo-500/20 mt-2"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-gray-300"
                >
                  الرسالة
                </label>
                <Textarea
                  id="message"
                  placeholder="كيف يمكننا مساعدتك؟"
                  rows={4}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-indigo-500/50 focus:ring-indigo-500/20 resize-none mt-2"
                />
              </div>

              <Button type="submit" variant="glow" className="w-full">
                إرسال الرسالة <Send className="mr-2 h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
              تواصل معنا <span className="text-indigo-400">اليوم</span>
            </h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              نحن هنا لمساعدتك في تحقيق أهدافك.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    البريد الإلكتروني
                  </h3>
                  <span className="text-gray-400 hover:text-white transition-colors">
                    info@example.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">الهاتف</h3>
                  <span
                    dir="ltr"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    +2 010 266 44 553
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">الموقع</h3>
                  <span className="text-gray-400 hover:text-white transition-colors">
                    القاهرة، مصر
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
