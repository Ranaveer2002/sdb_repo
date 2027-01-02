import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const HERO_IMG =
    "/assets/photo-1653481006616-aab561a77a3b.jpg";

const Hero = () => {
    const { t } = useLang();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
    const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.22]);

    return (
        <section ref={ref} id="top" data-testid="hero" className="hero-section relative overflow-hidden">
            <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
                <img
                    src={HERO_IMG}
                    alt="Banana plantation seen through the leaves"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                />
            </motion.div>
            <div className="absolute inset-0 bg-black/45" />
            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center">
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    data-testid="hero-eyebrow"
                    className="font-mono-utility text-[#F4C936] text-[11px] sm:text-xs uppercase tracking-[0.3em] mb-6"
                >
                    {t.heroEyebrow}
                </motion.p>
                <h1 className="font-display text-white tracking-tighter leading-[1.15]">
                    {t.heroLines.map((line, i) => (
                        <motion.span
                            key={`${line}-${i}`}
                            initial={{ y: 44, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.9, delay: 0.25 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
                            className={`block text-5xl sm:text-7xl lg:text-8xl ${
                                i === 2 ? "italic text-[#F4C936]" : ""
                            }`}
                        >
                            {line}
                        </motion.span>
                    ))}
                </h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.85 }}
                    data-testid="hero-subtext"
                    className="text-[#F5F0EB]/85 text-base sm:text-lg max-w-xl mt-8"
                >
                    {t.heroSub}
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1 }}
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-10"
                >
                    <a
                        href={waLink("Hi SDB Plantation, I'd like today's wholesale rates.")}
                        data-testid="hero-whatsapp-cta"
                        onClick={() => track("whatsapp_click", { source: "hero" })}
                        className="inline-flex items-center justify-center gap-2 bg-[#F4C936] text-[#1A2F1E] font-medium rounded-full px-8 py-4 hover:bg-[#FFD84D] transition-colors duration-200"
                    >
                        {t.heroRates}
                        <MessageCircle size={16} />
                    </a>
                    <a
                        href={`tel:${BUSINESS.founder.tel}`}
                        data-testid="hero-call-cta"
                        onClick={() => track("call_click", { source: "hero" })}
                        className="inline-flex items-center justify-center gap-2 border border-white/40 text-white rounded-full px-8 py-4 hover:bg-white hover:text-[#1A2F1E] transition-colors duration-200"
                    >
                        <Phone size={16} />
                        {BUSINESS.founder.display}
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
