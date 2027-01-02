import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const QUOTES = [
    { sa: "अतिथि देवो भवः", src: { en: "Taittiriya Upanishad", kn: "ತೈತ್ತಿರೀಯ ಉಪನಿಷದ್" } },
    { sa: "उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः", src: { en: "Hitopadesha", kn: "ಹಿತೋಪದೇಶ" } },
    { sa: "अन्नदाता सुखी भव", src: { en: "Traditional blessing", kn: "ಸಂಪ್ರದಾಯ ಆಶೀರ್ವಾದ" } },
    { sa: "अन्नं परब्रह्म स्वरूपम्", src: { en: "Traditional saying", kn: "ಸಂಪ್ರದಾಯ ಗಾದೆ" } },
    { sa: "श्रम एव जयते", src: { en: "Sanskrit proverb", kn: "ಸಂಸ್ಕೃತ ಗಾದೆ" } },
    { sa: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन", src: { en: "Bhagavad Gita 2.47", kn: "ಭಗವದ್ಗೀತೆ ೨.೪೭" } },
];

const QuoteStrip = () => {
    const { t, lang } = useLang();
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const idx = dayOfYear % QUOTES.length;
    const fallback = { sa: QUOTES[idx].sa, tr: t.quoteTrs[idx], src: QUOTES[idx].src[lang] };
    const quote = fallback;

    return (
        <section data-testid="quote-strip" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <motion.blockquote
                key={quote.sa}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className="text-center max-w-3xl mx-auto flex flex-col items-center gap-5"
            >
                <p className="font-devanagari text-3xl sm:text-4xl lg:text-5xl leading-snug text-[#1A2F1E]">
                    {quote.sa}
                </p>
                <p data-testid="quote-translation" className="font-display italic text-lg sm:text-xl text-[#5C504A]">
                    {quote.tr}
                </p>
                <p className="font-mono-utility text-[12px] uppercase tracking-[0.3em] text-[#415D43]">
                    — {quote.src}
                </p>
            </motion.blockquote>
        </section>
    );
};

export default QuoteStrip;
