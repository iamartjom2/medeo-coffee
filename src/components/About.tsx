"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="w-full bg-[#FAF8F5] text-[#111111] py-14 md:py-20 bg-grain overflow-hidden border-t border-[#111111]/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT STORY CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tighter uppercase mb-4">
              О НАС
            </h2>

            <div className="font-sans text-xs sm:text-sm md:text-[14.5px] text-[#111111]/85 space-y-3 font-normal leading-relaxed max-w-lg">
              <p className="font-bold text-sm sm:text-base text-[#111111]">
                Привет! Я Дмитрий, основатель MEDEO.
              </p>
              <p>
                Когда-то всё началось с простой идеи — создать небольшую, уютную кофейню, куда хочется возвращаться, куда приятно забежать не только за хорошим кофе, но и просто за настроением. Здесь можно немного выдохнуть, поболтать, выпить любимый напиток, попробовать сочный хот-дог или что-нибудь сладкое — и всё это по очень дружелюбным ценам.
              </p>
              <p>
                Мы ещё маленькие, но постепенно растём, пробуем новое и становимся лучше. И для нас действительно важен каждый человек, который открывает нашу дверь. Именно благодаря вам у MEDEO появляется своя история и своя атмосфера.
              </p>
              <p>
                Приходите в гости — будем рады познакомиться, накормить, напоить кофе и просто поболтать. Ждём вас!
              </p>
            </div>

            {/* SIGNATURE ACCENT */}
            <div className="mt-5">
              <span className="font-serif italic text-lg sm:text-xl font-bold text-[#111111] tracking-tight">
                Дмитрий и команда MEDEO
              </span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 flex flex-wrap items-center gap-3 justify-center lg:justify-start">
              <a
                href="https://yandex.com/maps/org/medeo_coffee/223897580868/?indoorLevel=1&ll=37.660916%2C55.754669&utm_source=share&z=16"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-[#111111] text-[#FAF8F5] font-display text-xs md:text-sm font-black tracking-wider uppercase hover:bg-[#FFC700] hover:text-[#111111] transition-all duration-300 shadow-md active:scale-95 text-center"
              >
                <MapPin className="w-4 h-4 text-[#FFC700] group-hover:text-[#111111] transition-colors" />
                <span>МЫ НА КАРТАХ</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT ATMOSPHERIC 9:16 PORTRAIT PHOTO */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full aspect-[9/16] max-w-[290px] sm:max-w-[330px] rounded-2xl overflow-hidden shadow-xl border border-[#111111]/10">
              <Image
                src="/images/barista-about.webp"
                alt="Дмитрий, основатель MEDEO за кофемашиной"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>

        {/* SUPPORT / TIPS STANDOUT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 sm:mt-14 p-6 sm:p-8 md:p-10 rounded-[28px] md:rounded-[32px] bg-[#111111] text-[#FAF8F5] border border-[#FFC700]/25 shadow-2xl relative overflow-hidden bg-grain-dark"
        >
          {/* BACKGROUND GLOW ACCENT */}
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#FFC700]/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-[#FFC700]/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 md:gap-8">
            {/* LEFT CONTENT */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FFC700]/15 border border-[#FFC700]/30 text-[#FFC700] text-xs md:text-sm font-bold uppercase tracking-wider mb-3">
                <span>Сказать спасибо команде</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-[#FAF8F5] tracking-tight uppercase mb-2 sm:mb-3">
                ПОДДЕРЖАТЬ <span className="text-[#FFC700]">КОФЕЙНЮ</span>
              </h3>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#FAF8F5]/85 leading-relaxed font-normal">
                Если вам нравится наш кофе, уют и теплота команды — вы можете оставить чаевые бариста и поддержать наш малый бизнес. Любой ваш вклад помогает нам развиваться, пробовать новые рецепты и делать MEDEO еще лучше!
              </p>
            </div>

            {/* RIGHT BUTTON & DETAILS */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <a
                href="https://spasibomir.ru/pay/34890"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#FFC700] text-[#111111] font-display text-xs sm:text-sm font-black tracking-wider uppercase hover:bg-white transition-all duration-300 shadow-lg active:scale-95 text-center"
              >
                <Heart className="w-4 h-4 fill-[#111111] text-[#111111] group-hover:scale-110 transition-transform" />
                <span>ОСТАВИТЬ ЧАЕВЫЕ</span>
              </a>
              <span className="text-center lg:text-right font-sans text-[11px] sm:text-xs text-[#FAF8F5]/50">
                Быстро через СБП и картой
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
