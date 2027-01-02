import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const YEARS = ["2010", "2014", null];

const OwnerCard = ({ name, role, slug, phone, img, imgPosition, testid }) => (
    <div data-testid={testid} className="border border-[#3B2F2F]/15 flex flex-col">
        <div className="overflow-hidden aspect-[4/3]">
            <img
                src={img}
                alt={name}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                style={imgPosition ? { objectPosition: imgPosition } : undefined}
            />
        </div>
        <div className="p-6 flex flex-col gap-1.5">
            <p className="font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#415D43]">{role}</p>
            <h3 className="font-display text-2xl tracking-tight">{name}</h3>
            <div className="flex gap-2 mt-3">
                <a
                    href={`tel:${phone.tel}`}
                    data-testid={`${testid}-call`}
                    onClick={() => track("call_click", { source: `story_${slug}` })}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-[#1A2F1E] rounded-full px-3 py-2 text-xs hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
                >
                    <Phone size={13} /> Call
                </a>
                <a
                    href={waLink(`Hi ${name.split(" ")[0]}, I'm reaching out from the SDB Plantation website.`, phone.wa)}
                    data-testid={`${testid}-whatsapp`}
                    onClick={() => track("whatsapp_click", { source: `story_${slug}` })}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full px-3 py-2 text-xs hover:bg-[#1DA851] transition-colors duration-200"
                >
                    <MessageCircle size={13} /> WhatsApp
                </a>
            </div>
        </div>
    </div>
);

const OwnersStory = () => {
    const { t, lang } = useLang();
    return (
    <section id="our-story" data-testid="owners-story" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
            {t.chOwners}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 flex flex-col gap-8"
            >
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter">
                    {t.storyTitleA} <span className="italic text-[#415D43]">{t.storyTitleB}</span>
                </h2>
                <p className="text-[#5C504A] leading-relaxed max-w-xl">
                    {t.storyPara}
                </p>
                <div className="border-l-2 border-[#F4C936] pl-6 flex flex-col gap-5">
                    {t.timeline.map((text, i) => (
                        <div key={i} data-testid={`timeline-${i}`} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                            <span className="font-mono-utility text-sm text-[#415D43] shrink-0 w-16">
                                {YEARS[i] ?? (lang === "kn" ? "ಇಂದು" : "Today")}
                            </span>
                            <p className="text-base text-[#5C504A]">{text}</p>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <OwnerCard
                        name="Sushilkumar Srimale"
                        role={t.roleFounder}
                        slug="founder"
                        phone={BUSINESS.founder}
                        img="/assets/aa0b305df66c5b1e.jpg"
                        testid="owner-founder"
                    />
                    <OwnerCard
                        name="Akashkumar Srimale"
                        role={t.roleCofounder}
                        slug="cofounder"
                        phone={BUSINESS.cofounder}
                        img="/assets/def77c3a3c9b047e.jpg"
                        imgPosition="50% 15%"
                        testid="owner-cofounder"
                    />
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-5"
            >
                <div data-testid="owners-duo-photo" className="overflow-hidden aspect-[4/5] border border-[#3B2F2F]/15">
                    <img
                        src="/assets/54cbe6199dc27105.jpg"
                        alt="Sushilkumar and Akashkumar Srimale at the SDB Plantation godown"
                        loading="lazy"
                        style={{ objectPosition: "50% 18%" }}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                    />
                </div>
                <p className="mt-4 font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#5C504A]">
                    {t.storyCaption}
                </p>
            </motion.div>
        </div>
    </section>
    );
};

export default OwnersStory;
