"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export interface PopularItem {
  id: string;
  name: string;
  price: string;
  image: string;
  isCover?: boolean;
}

const POPULAR_ITEMS: PopularItem[] = [
  {
    id: "pop-greek-dog",
    name: "Греческий дог",
    price: "229 ₽",
    image: "/images/hotdogs/menu-greek-dog.webp",
    isCover: true,
  },
  {
    id: "pop-pecan-cheesecake",
    name: "Чизкейк с пеканом",
    price: "199 ₽",
    image: "/images/hero/menu-dessert-choco-pecan-cheesecake.webp",
  },
  {
    id: "pop-salted-caramel-latte",
    name: "Латте соленая карамель",
    price: "от 189 ₽",
    image: "/images/hero/menu-salted-caramel-latte.webp",
  },
];

export default function PopularSection() {
  return (
    <section className="w-full bg-[#FAF8F5] text-[#111111] py-20 md:py-28 bg-grain">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* CENTERED HEADING: ПОПУЛЯРНОЕ */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-[#111111] uppercase">
            ПОПУЛЯРНОЕ
          </h2>
        </div>

        {/* PUMPKIN LATTE FEATURE BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative w-full rounded-[24px] sm:rounded-[32px] md:rounded-[36px] overflow-hidden mb-12 md:mb-16 border border-[#111111]/10 shadow-xl bg-[#0F0D0B]"
        >
          {/* MOBILE BANNER (VERTICAL 9:16 IMAGE, GENEROUS SPACING, PERFECT DRINK POSITIONING) */}
          <div className="relative w-full aspect-[4/5] xs:aspect-[3/4] sm:hidden overflow-hidden">
            <Image
              src="/images/pumpkin-latte-banner-mobile.webp"
              alt="Тыквенный пряный латте"
              fill
              unoptimized
              priority
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-102"
            />

            {/* TOP GRADIENT FOR CRISP TEXT CONTRAST, LEAVING THE DRINK UNTOUCHED */}
            <div className="absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-[#0F0D0B]/95 via-[#0F0D0B]/70 to-transparent pointer-events-none" />

            {/* MOBILE CONTENT OVERLAY */}
            <div className="absolute inset-0 p-5 xs:p-6 flex flex-col justify-between z-10">
              {/* TOP HEADER & DESCRIPTION WITH AMPLE BREATHING ROOM */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFC700] text-[#111111] font-display text-[10.5px] font-black uppercase tracking-wider shadow-md">
                    <span>🍁</span>
                    <span>Сезонный спешл</span>
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-[#FAF8F5] font-sans text-[10.5px] font-medium border border-white/15">
                    Ограниченная серия
                  </span>
                </div>

                <h3 className="font-display text-2xl xs:text-3xl font-black text-[#FAF8F5] tracking-tight uppercase leading-[1.08] mb-2.5">
                  ТЫКВЕННЫЙ <br />
                  <span className="text-[#FFC700]">ПРЯНЫЙ ЛАТТЕ</span>
                </h3>

                <p className="font-sans text-xs xs:text-sm text-[#FAF8F5]/90 leading-relaxed font-normal max-w-[280px]">
                  Согревающий осенний напиток с тыквенной карамелью, пряностями корицы и мускатного ореха.
                </p>
              </div>

              {/* BOTTOM FLOATING PRICE TAG */}
              <div>
                <div className="inline-flex items-center bg-[#111111]/85 backdrop-blur-md py-2 px-4 rounded-2xl border border-white/20 shadow-xl">
                  <span className="font-display text-lg font-black text-[#FFC700]">
                    189 ₽
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* DESKTOP / TABLET BANNER (HORIZONTAL 16:9 IMAGE) */}
          <div className="hidden sm:block relative w-full sm:aspect-[16/9] md:aspect-[1024/571] overflow-hidden">
            <Image
              src="/images/pumpkin-latte-banner.webp"
              alt="Тыквенный пряный латте"
              fill
              unoptimized
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-102"
            />

            {/* SOFT LEFT GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F0D0B]/90 via-[#0F0D0B]/60 to-transparent w-full sm:w-[55%] md:w-[46%]" />

            {/* DESKTOP CONTENT OVERLAY */}
            <div className="absolute inset-0 p-8 md:p-10 lg:p-12 flex flex-col justify-between z-10">
              {/* TOP BADGES */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFC700] text-[#111111] font-display text-xs md:text-sm font-black uppercase tracking-wider shadow-md">
                  <span>🍁</span>
                  <span>Сезонный спешл</span>
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-[#FAF8F5] font-sans text-xs md:text-sm font-medium border border-white/15">
                  Ограниченная серия
                </span>
              </div>

              {/* MAIN TEXT & PRICE */}
              <div className="max-w-[300px] md:max-w-[360px] lg:max-w-[400px]">
                <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-[#FAF8F5] tracking-tight uppercase leading-[1.05] mb-3">
                  ТЫКВЕННЫЙ <br />
                  <span className="text-[#FFC700]">ПРЯНЫЙ ЛАТТЕ</span>
                </h3>
                <p className="font-sans text-sm md:text-base text-[#FAF8F5]/85 leading-relaxed mb-5 font-normal">
                  Согревающий осенний напиток с нежной тыквенной карамелью, пряными нотами корицы и мускатного ореха под бархатистой пенкой.
                </p>

                {/* PRICE PILL */}
                <div className="inline-flex items-center bg-[#111111]/80 backdrop-blur-md py-2.5 px-5 rounded-2xl border border-white/20 shadow-lg">
                  <span className="font-display text-lg md:text-xl font-black text-[#FFC700]">
                    189 ₽
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 LARGE PRODUCT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {POPULAR_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group bg-[#FFFFFF] p-5 rounded-3xl border border-[#111111]/5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`relative w-full aspect-square mb-4 overflow-hidden rounded-2xl bg-[#FAF8F5]/60 flex items-center justify-center ${
                    item.isCover ? "p-0" : "p-4"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      unoptimized
                      className={
                        item.isCover
                          ? "object-cover rounded-2xl"
                          : "object-contain drop-shadow-sm"
                      }
                    />
                  </motion.div>
                </div>

                <h3 className="font-display font-black text-lg md:text-xl text-[#111111] text-center mb-2 tracking-tight">
                  {item.name}
                </h3>
              </div>

              <div className="flex items-center justify-center bg-[#FAF8F5] py-2.5 px-3.5 rounded-2xl border border-[#111111]/4 mt-2">
                <span className="font-display text-sm sm:text-base font-black text-[#111111]">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
