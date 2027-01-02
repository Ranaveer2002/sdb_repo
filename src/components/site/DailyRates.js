import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const AREAS = [
    "KR Market", "Yeshwanthpur", "Hebbal", "KR Puram", "Whitefield", "Hoskote",
    "Marathahalli", "Bellandur", "Electronic City", "HSR Layout", "BTM Layout",
    "Jayanagar", "Banashankari", "Koramangala", "Indiranagar", "Rajajinagar",
    "Malleshwaram", "Shivajinagar", "Peenya", "Vijayanagar",
    "RT Nagar", "Bagalur", "Yelahanka New Town", "Devanahalli", "Thanisandra", "Sahakar Nagar",
];

const DailyRates = () => {
    const { t } = useLang();
    return (
        <section id="rates" data-testid="daily-rates" className="bg-[#1A2F1E] text-[#F5F0EB] py-16 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#F4C936] mb-4">
                        {t.ctaEyebrow}
                    </p>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mb-6">
                        {t.ctaTitleA} <span className="italic text-[#F4C936]">{t.ctaTitleB}</span>
                    </h2>
                    <p className="text-[#F5F0EB]/70 leading-relaxed max-w-xl mb-10">
                        {t.ctaText}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <a
                            href={`tel:${BUSINESS.founder.tel}`}
                            data-testid="rates-call-cta"
                            onClick={() => track("call_click", { source: "rates" })}
                            className="inline-flex items-center justify-center gap-2 bg-[#F4C936] text-[#1A2F1E] font-medium rounded-full px-8 py-4 hover:bg-[#FFD84D] transition-colors duration-200"
                        >
                            <Phone size={16} />
                            {t.ctaCall}
                        </a>
                        <a
                            href={waLink("Hi, what's today's wholesale banana rate?")}
                            data-testid="rates-whatsapp-cta"
                            onClick={() => track("whatsapp_click", { source: "rates" })}
                            className="inline-flex items-center justify-center gap-2 border border-[#F5F0EB]/40 text-[#F5F0EB] rounded-full px-8 py-4 hover:bg-[#F5F0EB] hover:text-[#1A2F1E] transition-colors duration-200"
                        >
                            <MessageCircle size={16} />
                            {t.ctaWhats}
                        </a>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="mt-16 sm:mt-24 border-t border-[#F5F0EB]/15 pt-10"
                >
                    <p data-testid="areas-title" className="flex items-center gap-2.5 font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#F4C936] mb-6">
                        <MapPin size={14} />
                        {t.areasTitle}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                        {AREAS.map((a) => (
                            <span
                                key={a}
                                data-testid={`area-${a.toLowerCase().replace(/\s+/g, "-")}`}
                                className="border border-[#F5F0EB]/20 rounded-full px-3 py-2.5 font-mono-utility text-[11px] uppercase tracking-[0.12em] text-[#F5F0EB]/80 text-center flex items-center justify-center"
                            >
                                {a}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DailyRates;
