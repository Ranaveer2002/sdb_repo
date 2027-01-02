import { Instagram, Phone, MessageCircle, MapPin } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const EXPLORE_NAV = [0, 2, 4];
const EXPLORE_HREFS = ["#varieties", "#how-we-work", "#gallery"];
const EXPLORE_IDS = ["varieties", "how", "gallery"];
const VARIETY_NAMES_EN = ["Robusta", "Yelakki", "Nendran", "Red Banana"];

const COL_HEAD = "font-mono-utility text-[12px] sm:text-[12px] uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#F5F0EB]/50 mb-2";
const COL_LINK = "text-[11px] sm:text-sm text-[#F5F0EB]/80 hover:text-[#F4C936] transition-colors duration-200";

const Footer = () => {
    const { t } = useLang();
    return (
    <footer data-testid="site-footer" className="bg-[#1A2F1E] text-[#F5F0EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-[#F5F0EB]/10">
                <div className="flex items-center justify-end gap-2.5 sm:gap-3 mb-5">
                    <p className="font-mono-utility text-[12px] sm:text-[12px] uppercase tracking-[0.2em] text-[#F5F0EB]/50 mr-1">
                        {t.footerFollowOn}
                    </p>
                    <a
                        data-testid="footer-instagram"
                        href={BUSINESS.instagram}
                        aria-label="Instagram"
                        onClick={() => track("instagram_click", { source: "footer" })}
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#F4C936] text-[#1A2F1E] flex items-center justify-center hover:bg-[#FFD84D] hover:scale-105 transition-all duration-200"
                    >
                        <Instagram size={16} />
                    </a>
                    <a
                        data-testid="footer-whatsapp"
                        href={waLink("Hi SDB Plantation!")}
                        aria-label="WhatsApp"
                        onClick={() => track("whatsapp_click", { source: "footer_icon" })}
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#F4C936] text-[#1A2F1E] flex items-center justify-center hover:bg-[#FFD84D] hover:scale-105 transition-all duration-200"
                    >
                        <MessageCircle size={16} />
                    </a>
                </div>
                <div className="flex flex-row items-center justify-between gap-3 sm:gap-6">
                    <h2 data-testid="footer-lets-talk" className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tighter whitespace-nowrap">
                        Let's Talk<span className="italic text-[#F4C936]">.</span>
                    </h2>
                    <a
                        href={waLink("Hi SDB Plantation, let's talk bananas.")}
                        data-testid="footer-cta-whatsapp"
                        onClick={() => track("whatsapp_click", { source: "footer" })}
                        className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full px-4 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-base font-medium whitespace-nowrap hover:bg-[#1DA851] transition-colors duration-200 shrink-0"
                    >
                        <MessageCircle size={15} />
                        {t.orderWhatsapp}
                    </a>
                </div>
            </div>
            <div className="grid grid-cols-[0.85fr_0.85fr_1.3fr] gap-3 sm:gap-10">
                <div className="flex flex-col gap-2.5 sm:gap-3">
                    <p className={COL_HEAD}>{t.footerExplore}</p>
                    {EXPLORE_NAV.map((navIdx, i) => (
                        <a
                            key={EXPLORE_HREFS[i]}
                            data-testid={`footer-link-${EXPLORE_IDS[i]}`}
                            href={EXPLORE_HREFS[i]}
                            className={COL_LINK}
                        >
                            {t.nav[navIdx]}
                        </a>
                    ))}
                </div>
                <div className="flex flex-col gap-2.5 sm:gap-3">
                    <p className={COL_HEAD}>{t.footerVarieties}</p>
                    {VARIETY_NAMES_EN.map((v, i) => (
                        <a
                            key={v}
                            data-testid={`footer-variety-${v.toLowerCase().replace(/\s+/g, "-")}`}
                            href={waLink(`Hi, I'd like today's rate for ${v}`)}
                            onClick={() => track("whatsapp_click", { source: `footer_${v}` })}
                            className={COL_LINK}
                        >
                            {t.varietyNames[i]}
                        </a>
                    ))}
                </div>
                <div className="flex flex-col gap-2.5 sm:gap-3">
                    <p className={COL_HEAD}>{t.footerContact}</p>
                    <a
                        data-testid="footer-call-founder"
                        href={`tel:${BUSINESS.founder.tel}`}
                        onClick={() => track("call_click", { source: "footer" })}
                        className={`flex items-center gap-1.5 ${COL_LINK}`}
                    >
                        <Phone size={12} className="shrink-0" /> <span className="sm:whitespace-nowrap">{BUSINESS.founder.display}</span>
                    </a>
                    <a
                        data-testid="footer-call-cofounder"
                        href={`tel:${BUSINESS.cofounder.tel}`}
                        onClick={() => track("call_click", { source: "footer_cofounder" })}
                        className={`flex items-center gap-1.5 ${COL_LINK}`}
                    >
                        <Phone size={12} className="shrink-0" /> <span className="sm:whitespace-nowrap">{BUSINESS.cofounder.display}</span>
                    </a>
                    <p data-testid="footer-address" className="flex items-start gap-1.5 text-[11px] sm:text-sm text-[#F5F0EB]/60 leading-relaxed">
                        <MapPin size={12} className="shrink-0 mt-0.5 sm:mt-1" />
                        {BUSINESS.address}
                    </p>
                    <p className="font-mono-utility text-[12px] sm:text-[12px] uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#F5F0EB]/40">{t.hours}</p>
                </div>
            </div>
            <div className="border-t border-[#F5F0EB]/10 mt-10 sm:mt-12 pt-6 sm:pt-8 flex items-center justify-between gap-1.5 sm:gap-2 font-mono-utility text-[12px] sm:text-[12px] uppercase tracking-normal sm:tracking-[0.2em] text-[#F5F0EB]/40 whitespace-nowrap">
                <p className="shrink-0">{t.footerTag}</p>
                <div className="flex flex-col items-center justify-center gap-0.5 shrink-0">
                    <span data-testid="footer-logo" className="font-display text-[12px] sm:text-xl tracking-tight text-[#F5F0EB] whitespace-nowrap">
                        SDB <span className="italic text-[#F4C936]">Plantation</span>
                    </span>
                    <span className="text-[#C9A227] text-[12px] sm:text-[12px] whitespace-nowrap">{t.logoTag}</span>
                </div>
                <p className="shrink-0">{t.footerRights.replace("{year}", new Date().getFullYear())}</p>
            </div>
        </div>
    </footer>
    );
};

export default Footer;
