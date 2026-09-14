"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function YandexDelivery() {
  return (
    <section id="delivery" className="w-full bg-[#111111] text-[#FAF8F5] py-20 md:py-28 bg-grain-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          {/* LEFT PROMOTIONAL CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-6 flex flex-col justify-center"
          >
            {/* YANDEX EATS BRAND ICON */}
            <div className="mb-4">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shadow-lg border border-[#FFC700]/30">
                <Image
                  src="/images/yandex-eats-badge.webp"
                  alt="Яндекс Еда"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-[#FAF8F5] tracking-tighter uppercase leading-[0.95] mb-6">
              ДОСТАВКА <br />
              <span className="text-[#FFC700]">ЯНДЕКС</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#FAF8F5]/85 max-w-lg leading-relaxed mb-8 font-medium">
              Хочется в MEDEO, но нет времени приехать? <br />
              Пусть MEDEO приедет к вам — в офис, домой <br />
              или куда удобно. <br />
              Просто оформите заказ через «Яндекс Еда»
            </p>

            <div className="flex justify-center md:justify-start">
              <a
                href="https://eda.yandex.ru/r/medeo_coffee_eats_restaurant?is_ad=true&placeSlug=medeo_coffee_eats"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto max-w-xs sm:max-w-none flex items-center justify-center px-8 py-3.5 rounded-full bg-[#FFC700] text-[#111111] font-display text-xs md:text-sm font-black tracking-wider uppercase hover:bg-[#FAF8F5] transition-all duration-300 shadow-lg active:scale-95 text-center"
              >
                ЗАКАЗАТЬ ДОСТАВКУ
              </a>
            </div>
          </motion.div>

          {/* RIGHT TAKEAWAY BAG & CUP PHOTO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full aspect-[4/3] max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-[#FAF8F5]/10">
              <Image
                src="/images/yandex-bag.webp"
                alt="MEDEO Yandex Delivery Packaging"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
