import { motion } from "framer-motion";
import { Handshake, Warehouse, Truck } from "lucide-react";
import { useLang } from "@/lib/i18n";

const ICONS = [Handshake, Warehouse, Truck];

const TrustStrip = () => {
    const { t } = useLang();
    return (
    <section data-testid="trust-strip" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#3B2F2F]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#3B2F2F]/15">
            {t.trust.map((item, i) => {
                const Icon = ICONS[i];
                return (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    data-testid={`trust-card-${i}`}
                    className="flex flex-col items-start gap-4 p-8 sm:p-10 h-full"
                >
                    <Icon size={28} strokeWidth={1.5} className="text-[#415D43]" />
                    <h3 className="font-display text-2xl tracking-tight">{item.title}</h3>
                    <p className="text-base text-[#5C504A] leading-relaxed">{item.text}</p>
                </motion.div>
                );
            })}
        </div>
    </section>
    );
};

export default TrustStrip;
