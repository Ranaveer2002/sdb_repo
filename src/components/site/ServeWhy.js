import { motion } from "framer-motion";
import { Store, Coffee, Hotel, Landmark, Repeat, BadgeIndianRupee, Layers, Truck, UserCheck, Timer } from "lucide-react";
import { useLang } from "@/lib/i18n";

const SERVE_ICONS = [Store, Coffee, Hotel, Landmark, Repeat];
const WHY_ICONS = [BadgeIndianRupee, Layers, Truck, UserCheck, Timer];

const Row = ({ icon: Icon, text, testid }) => (
    <div data-testid={testid} className="flex items-center gap-4 px-6 sm:px-8 border-b border-[#3B2F2F]/12 last:border-b-0 h-20">
        <Icon size={20} strokeWidth={1.5} className="text-[#415D43] shrink-0" />
        <span className="text-sm sm:text-base">{text}</span>
    </div>
);

const ServeWhy = () => {
    const { t } = useLang();
    return (
    <section data-testid="who-we-serve" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
            {t.chFit}
        </p>
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
            <div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-tighter mb-8">
                    {t.serveTitleA} <span className="italic text-[#415D43]">{t.serveTitleB}</span>
                </h2>
                <div className="border border-[#3B2F2F]/15">
                    {t.serve.map((text, i) => (
                        <Row key={text} icon={SERVE_ICONS[i]} text={text} testid={`serve-row-${i}`} />
                    ))}
                </div>
            </div>
            <div>
                <h2 className="font-display text-3xl sm:text-4xl tracking-tighter mb-8">
                    {t.whyTitleA} <span className="italic text-[#415D43]">{t.whyTitleB}</span>
                </h2>
                <div className="border border-[#3B2F2F]/15 bg-[#EAE3D9]">
                    {t.why.map((text, i) => (
                        <Row key={text} icon={WHY_ICONS[i]} text={text} testid={`why-row-${i}`} />
                    ))}
                </div>
            </div>
        </motion.div>
    </section>
    );
};

export default ServeWhy;
