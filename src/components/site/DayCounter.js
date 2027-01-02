import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const DayCounter = () => {
    const { t } = useLang();
    const days = Math.floor((Date.now() - new Date(2010, 0, 1).getTime()) / 86400000);
    const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    return (
        <section data-testid="day-counter" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 border-t border-[#3B2F2F]/10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center gap-3"
            >
                <p data-testid="day-counter-number" className="font-mono-utility text-6xl sm:text-8xl text-[#415D43] tracking-tight">
                    {days.toLocaleString("en-IN")}
                </p>
                <p className="font-display text-2xl sm:text-3xl tracking-tight">
                    {t.counterA} <span className="italic text-[#415D43]">{t.counterB}</span>
                </p>
                <p data-testid="day-counter-date" className="font-mono-utility text-[12px] uppercase tracking-[0.3em] text-[#5C504A]">
                    {today}
                </p>
            </motion.div>
        </section>
    );
};

export default DayCounter;
