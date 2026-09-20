"use client";

import { useState, useId } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle, Loader2, User, Calendar, Coffee, MessageSquareHeart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function FeedbackPage() {
  const formId = useId();
  const [formData, setFormData] = useState({
    fullName: "",
    visitDate: "",
    orderDetails: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Не удалось отправить форму");
      }

      setStatus("success");
      setFormData({
        fullName: "",
        visitDate: "",
        orderDetails: "",
        message: "",
      });
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Произошла непредвиденная ошибка. Попробуйте еще раз.");
      }
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#FAF8F5] flex flex-col justify-between selection:bg-[#FFC700] selection:text-[#111111]">
      <Header />

      <main className="flex-1 py-12 md:py-20 px-4 sm:px-6 md:px-10 flex items-center justify-center bg-grain-dark relative overflow-hidden">
        {/* TOP GLOW */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FFC700]/10 blur-[120px] pointer-events-none" />

        <div className="w-full max-w-2xl relative z-10">
          {/* BACK LINK */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#FAF8F5]/60 hover:text-[#FFC700] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Вернуться на главную</span>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#141414] border border-[#FFC700]/30 rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 md:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden"
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-[#FFC700]/15 text-[#FFC700] flex items-center justify-center mb-6 border border-[#FFC700]/30 shadow-inner">
                  <CheckCircle2 className="w-11 h-11 text-[#FFC700]" />
                </div>

                <h1 className="font-display font-black text-2xl sm:text-3xl text-[#FAF8F5] uppercase tracking-tight mb-3">
                  Ваше обращение отправлено
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#FAF8F5]/70 max-w-md mx-auto leading-relaxed mb-8">
                  Спасибо за ваше обращение! Мы внимательно ознакомимся с ним и учтем каждое пожелание для улучшения работы кофейни MEDEO.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/"
                    className="px-8 py-3.5 bg-[#FFC700] text-[#111111] hover:bg-[#E6B200] font-display font-black text-xs uppercase tracking-wider rounded-2xl transition-all shadow-md active:scale-95 text-center"
                  >
                    На главную
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-[#FAF8F5]/80 font-display font-bold text-xs uppercase tracking-wider rounded-2xl transition-colors"
                  >
                    Отправить ещё одно
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                {/* HEADER */}
                <div className="mb-8">
                  <div className="flex items-center gap-1.5 text-[#FFC700] font-display text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mb-2.5">
                    <MessageSquareHeart className="w-4 h-4" />
                    <span>Обратная связь</span>
                  </div>

                  <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#FAF8F5] uppercase tracking-tight leading-tight">
                    Электронная книга жалоб и предложений
                  </h1>
                  <p className="font-sans text-xs sm:text-sm text-[#FAF8F5]/60 mt-2 leading-relaxed">
                    Заполните форму ниже, чтобы оставить отзыв, пожелание или сообщить о ситуации при посещении MEDEO. Все поля обязательны для заполнения.
                  </p>
                </div>

                {/* ERROR BANNER */}
                {status === "error" && errorMessage && (
                  <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-200 flex items-start gap-3 text-xs sm:text-sm">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* FULL NAME */}
                  <div>
                    <label
                      htmlFor={`${formId}-page-fullName`}
                      className="flex items-center gap-1.5 font-display text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>ФИО</span>
                      <span className="text-red-400">*</span>
                    </label>
                    <input
                      id={`${formId}-page-fullName`}
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Иванов Иван Иванович"
                      disabled={status === "loading"}
                      className="w-full px-4 py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* VISIT DATE & WHAT WAS ORDERED */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor={`${formId}-page-visitDate`}
                        className="flex items-center gap-1.5 font-display text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Дата посещения</span>
                        <span className="text-red-400">*</span>
                      </label>
                      <input
                        id={`${formId}-page-visitDate`}
                        type="date"
                        name="visitDate"
                        required
                        value={formData.visitDate}
                        onChange={handleChange}
                        disabled={status === "loading"}
                        className="w-full px-4 py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50 [color-scheme:dark]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-page-orderDetails`}
                        className="flex items-center gap-1.5 font-display text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                        <span>Что заказывали</span>
                        <span className="text-red-400">*</span>
                      </label>
                      <input
                        id={`${formId}-page-orderDetails`}
                        type="text"
                        name="orderDetails"
                        required
                        value={formData.orderDetails}
                        onChange={handleChange}
                        placeholder="Например: Флэт уайт, Хот-дог"
                        disabled={status === "loading"}
                        className="w-full px-4 py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* MESSAGE / COMPLAINT / SUGGESTION */}
                  <div>
                    <label
                      htmlFor={`${formId}-page-message`}
                      className="flex items-center gap-1.5 font-display text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                    >
                      <MessageSquareHeart className="w-3.5 h-3.5" />
                      <span>Текст обращения / жалобы / предложения</span>
                      <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id={`${formId}-page-message`}
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Опишите подробно ваши впечатления, пожелания или возникшую ситуацию..."
                      disabled={status === "loading"}
                      className="w-full px-4 py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-4 bg-[#FFC700] text-[#111111] hover:bg-[#E6B200] font-display font-black text-sm uppercase tracking-wider rounded-2xl transition-all shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Отправка обращения...</span>
                        </>
                      ) : (
                        <span>Отправить обращение</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
