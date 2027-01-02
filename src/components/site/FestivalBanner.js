import Marquee from "react-fast-marquee";
import { Sparkles } from "lucide-react";
import { waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const WINDOW_DAYS = 30;

// Festival dates set through 2030 — no yearly refresh needed.
const FESTIVALS = [
    { name: { en: "Raksha Bandhan", kn: "ರಕ್ಷಾ ಬಂಧನ" }, dates: ["2026-08-28", "2027-08-17", "2028-08-06", "2029-08-25", "2030-08-14"] },
    { name: { en: "Varalakshmi Vrata", kn: "ವರಮಹಾಲಕ್ಷ್ಮೀ ವ್ರತ" }, dates: ["2026-08-14", "2027-08-06", "2028-08-25", "2029-08-17", "2030-08-09"] },
    { name: { en: "Ganesha Chaturthi", kn: "ಗಣೇಶ ಚತುರ್ಥಿ" }, dates: ["2026-09-14", "2027-09-03", "2028-08-22", "2029-09-11", "2030-09-01"] },
    { name: { en: "Dasara", kn: "ದಸರಾ" }, dates: ["2026-10-20", "2027-10-09", "2028-09-28", "2029-10-17", "2030-10-06"] },
    { name: { en: "Deepavali", kn: "ದೀಪಾವಳಿ" }, dates: ["2026-11-08", "2027-10-29", "2028-10-17", "2029-11-05", "2030-10-26"] },
    { name: { en: "Makara Sankranti", kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ" }, fixed: [1, 14] },
    { name: { en: "Ugadi", kn: "ಯುಗಾದಿ" }, dates: ["2026-03-19", "2027-04-08", "2028-03-28", "2029-03-16", "2030-04-04"] },
];

const FestivalBanner = () => {
    const { t, lang } = useLang();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let active = null;
    for (const f of FESTIVALS) {
        const dates = f.fixed
            ? [0, 1].map((y) => new Date(today.getFullYear() + y, f.fixed[0] - 1, f.fixed[1]))
            : f.dates.map((d) => new Date(`${d}T00:00:00`));
        for (const d of dates) {
            const diff = Math.round((d - today) / 86400000);
            if (diff >= 0 && diff <= WINDOW_DAYS && (!active || diff < active.diff)) {
                active = { f, d, diff };
            }
        }
    }
    if (!active) return null;
    const dateStr = active.d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    const name = active.f.name[lang];
    const text = t.festTemplate.replace("{name}", name).replace("{date}", dateStr);
    const link = waLink(`Hi, I want to book banana lots in advance for ${active.f.name.en} (${dateStr}).`);
    return (
        <div data-testid="festival-banner" className="bg-[#F4C936] text-[#1A2F1E] overflow-hidden">
            <Marquee speed={32} gradient={false} pauseOnHover={false} className="py-2.5">
                {Array.from({ length: 3 }).map((_, i) => (
                    <span key={i} className="flex items-center whitespace-nowrap text-xs sm:text-sm font-medium">
                        <Sparkles size={14} className="shrink-0 mx-3" />
                        <span>{text}</span>
                        <a
                            href={link}
                            data-testid={i === 0 ? "festival-book" : undefined}
                            onClick={() => track("whatsapp_click", { source: "festival_banner" })}
                            className="underline underline-offset-2 font-bold mx-3"
                        >
                            {t.festCta}
                        </a>
                        <span className="mx-2">•</span>
                    </span>
                ))}
            </Marquee>
        </div>
    );
};

export default FestivalBanner;
