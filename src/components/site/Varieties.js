import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const VARIETIES = [
    { name: "Robusta", img: "/assets/photo-1653481006620-dbb70963c713.jpg", span: "sm:col-span-2" },
    { name: "Yelakki", img: "/assets/photo-1543218024-57a70143c369.jpg", span: "" },
    { name: "Nendran", img: "/assets/photo-1603833665858-e61d17a86224.jpg", span: "" },
    { name: "Red Banana", img: "/assets/photo-1526892523967-3e939630b835.jpg", span: "sm:col-span-2" },
];

const Varieties = () => {
    const { t } = useLang();
    return (
    <section id="varieties" data-testid="varieties-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
                <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
                    {t.chFruit}
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter">
                    {t.varietiesTitleA} <span className="italic text-[#415D43]">{t.varietiesTitleB}</span>
                </h2>
            </div>
            <p className="text-base text-[#5C504A] max-w-xs">
                {t.varietiesNote}
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VARIETIES.map((v, i) => (
                <motion.article
                    key={v.name}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    data-testid={`variety-card-${v.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`group flex flex-col border border-[#3B2F2F]/15 bg-[#F5F0EB] h-full ${v.span}`}
                >
                    <div className="overflow-hidden aspect-[16/9]">
                        <img
                            src={v.img}
                            alt={`${v.name} bananas`}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </div>
                    <div className="flex flex-col flex-1 p-6 sm:p-8">
                        <p className="font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#415D43] mb-3">
                            {t.varietyTag}
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-2">{t.varietyNames[i]}</h3>
                        <p className="text-base text-[#5C504A] leading-relaxed mb-6">{t.varietyNotes[i]}</p>
                        <a
                            href={waLink(`Hi, I'd like today's rate for ${v.name}`)}
                            data-testid={`ask-rate-${v.name.toLowerCase().replace(/\s+/g, "-")}`}
                            onClick={() => track("whatsapp_click", { source: `variety_${v.name}` })}
                            className="mt-auto inline-flex items-center justify-center gap-2 border border-[#1A2F1E] rounded-full px-6 py-3 font-mono-utility text-[11px] uppercase tracking-[0.2em] hover:bg-[#1A2F1E] hover:text-[#F4C936] transition-colors duration-200"
                        >
                            {t.askRate}
                            <ArrowUpRight size={14} />
                        </a>
                    </div>
                </motion.article>
            ))}
        </div>
    </section>
    );
};

export default Varieties;
