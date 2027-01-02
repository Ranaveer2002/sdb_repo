import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const STEPS = [
    {
        num: "01",
        img: "/assets/9f9dee20f4a4de54.jpg",
        alt: "Fresh banana bunches being loaded onto a truck at the farm in early morning light",
    },
    {
        num: "02",
        img: "/assets/88635b393395c214.jpg",
        alt: "Grading and crates inside the SDB godown",
    },
    {
        num: "03",
        img: "/assets/453e4f559c3a8035.jpg",
        alt: "SDB's own delivery vehicles inside the godown",
    },
];

const HowWeWork = () => {
    const { t } = useLang();
    return (
    <section id="how-we-work" data-testid="how-we-work" className="bg-[#1A2F1E] text-[#F5F0EB] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#F4C936] mb-4">
                {t.chProcess}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mb-16 sm:mb-24">
                {t.hwwTitleA} <span className="italic text-[#F4C936]">{t.hwwTitleB}</span>
            </h2>
            <div className="flex flex-col gap-16 sm:gap-24">
                {STEPS.map((step, i) => (
                    <motion.div
                        key={step.num}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        data-testid={`process-step-${step.num}`}
                        className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center ${
                            i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                        }`}
                    >
                        <div className="md:col-span-7 overflow-hidden aspect-[4/3]">
                            <img
                                src={step.img}
                                alt={step.alt}
                                loading="lazy"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                            />
                        </div>
                        <div className="md:col-span-5 flex flex-col gap-4">
                            <span className="font-mono-utility text-5xl sm:text-6xl text-[#F4C936]/90">
                                {step.num}
                            </span>
                            <h3 className="font-display text-3xl sm:text-4xl tracking-tight">{t.steps[i].title}</h3>
                            <p className="text-base text-[#F5F0EB]/70 leading-relaxed max-w-md">{t.steps[i].text}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
    );
};

export default HowWeWork;
