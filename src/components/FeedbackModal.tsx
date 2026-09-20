"use client";

import { useEffect, useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Loader2, User, Calendar, Coffee, MessageSquareHeart } from "lucide-react";

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
  const formId = useId();
  const [formData, setFormData] = useState({
    fullName: "",
    visitDate: "",
    orderDetails: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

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
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* BACKDROP OVERLAY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* MODAL CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-title`}
            className="relative w-full max-w-xl bg-[#141414] text-[#FAF8F5] border border-[#FFC700]/30 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] z-10 my-auto overflow-hidden font-sans"
          >
            {/* AMBER TOP GLOW DECORATION */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#FFC700]/10 blur-3xl pointer-events-none" />

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-full bg-white/5 hover:bg-[#FFC700] text-white/70 hover:text-[#111111] flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFC700] z-20"
              aria-label="Закрыть модальное окно"
            >
              <X className="w-5 h-5" />
            </button>

            {status === "success" ? (
              /* SUCCESS STATE */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 sm:py-10 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFC700]/15 text-[#FFC700] flex items-center justify-center mb-6 shadow-inner border border-[#FFC700]/30">
                  <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11 text-[#FFC700]" />
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#FAF8F5] uppercase tracking-tight mb-3">
                  Ваше обращение отправлено
                </h3>

                <p className="font-sans text-sm sm:text-base text-[#FAF8F5]/70 max-w-md mx-auto leading-relaxed mb-8">
                  Спасибо за обратную связь! Мы внимательно изучаем каждый отзыв, чтобы сделать визиты в MEDEO ещё приятнее и вкуснее.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-8 py-3.5 bg-[#FFC700] text-[#111111] hover:bg-[#E6B200] font-display font-black text-xs uppercase tracking-wider rounded-2xl transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    Понятно
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-[#FAF8F5]/80 font-display font-bold text-xs uppercase tracking-wider rounded-2xl transition-colors cursor-pointer"
                  >
                    Написать ещё одно
                  </button>
                </div>
              </motion.div>
            ) : (
              /* FORM STATE */
              <div>
                {/* HEADER */}
                <div className="mb-6 sm:mb-8 pr-8">
                  <div className="flex items-center gap-1.5 text-[#FFC700] font-display text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mb-2.5">
                    <MessageSquareHeart className="w-4 h-4" />
                    <span>Обратная связь</span>
                  </div>

                  <h2
                    id={`${formId}-title`}
                    className="font-display font-black text-xl sm:text-2xl md:text-3xl text-[#FAF8F5] uppercase tracking-tight leading-tight"
                  >
                    Электронная книга жалоб и предложений
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-[#FAF8F5]/60 mt-2 leading-relaxed">
                    Расскажите о ваших впечатлениях от визита, замечаниях или идеях. Все поля обязательны для заполнения.
                  </p>
                </div>

                {/* ERROR BANNER */}
                {status === "error" && errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-200 flex items-start gap-3 text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* FULL NAME */}
                  <div>
                    <label
                      htmlFor={`${formId}-fullName`}
                      className="flex items-center gap-1.5 font-display text-[11px] sm:text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>ФИО</span>
                      <span className="text-red-400">*</span>
                    </label>
                    <input
                      id={`${formId}-fullName`}
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Иванов Иван Иванович"
                      disabled={status === "loading"}
                      className="w-full px-4 py-3 sm:py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* VISIT DATE & ORDER DETAILS (GRID ON TABLET/DESKTOP) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* VISIT DATE */}
                    <div>
                      <label
                        htmlFor={`${formId}-visitDate`}
                        className="flex items-center gap-1.5 font-display text-[11px] sm:text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Дата посещения</span>
                        <span className="text-red-400">*</span>
                      </label>
                      <input
                        id={`${formId}-visitDate`}
                        type="date"
                        name="visitDate"
                        required
                        value={formData.visitDate}
                        onChange={handleChange}
                        disabled={status === "loading"}
                        className="w-full px-4 py-3 sm:py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50 [color-scheme:dark]"
                      />
                    </div>

                    {/* WHAT WAS ORDERED */}
                    <div>
                      <label
                        htmlFor={`${formId}-orderDetails`}
                        className="flex items-center gap-1.5 font-display text-[11px] sm:text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                        <span>Что заказывали</span>
                        <span className="text-red-400">*</span>
                      </label>
                      <input
                        id={`${formId}-orderDetails`}
                        type="text"
                        name="orderDetails"
                        required
                        value={formData.orderDetails}
                        onChange={handleChange}
                        placeholder="Например: Капучино, Хот-дог"
                        disabled={status === "loading"}
                        className="w-full px-4 py-3 sm:py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* MESSAGE / COMPLAINT / SUGGESTION */}
                  <div>
                    <label
                      htmlFor={`${formId}-message`}
                      className="flex items-center gap-1.5 font-display text-[11px] sm:text-xs font-bold text-[#FFC700] uppercase tracking-wider mb-2"
                    >
                      <MessageSquareHeart className="w-3.5 h-3.5" />
                      <span>Текст обращения / жалобы / предложения</span>
                      <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id={`${formId}-message`}
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Опишите ваши впечатления, замечания или предложения по улучшению..."
                      disabled={status === "loading"}
                      className="w-full px-4 py-3 sm:py-3.5 bg-[#1C1C1C] border border-white/10 rounded-2xl text-sm sm:text-base text-[#FAF8F5] placeholder-[#FAF8F5]/30 focus:outline-none focus:border-[#FFC700] focus:ring-1 focus:ring-[#FFC700] transition-colors resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="pt-2 sm:pt-3">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full py-4 bg-[#FFC700] text-[#111111] hover:bg-[#E6B200] font-display font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl transition-all shadow-lg hover:shadow-xl active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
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
      )}
    </AnimatePresence>
  );
}
