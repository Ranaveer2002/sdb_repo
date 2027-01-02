import { useState } from "react";
import { Phone, MessageCircle, Languages, Menu, X } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const NAV = [
    { href: "#varieties" },
    { href: "#rates" },
    { href: "#how-we-work" },
    { href: "#our-story" },
    { href: "#gallery" },
];

const Header = () => {
    const { t, toggle } = useLang();
    const [menuOpen, setMenuOpen] = useState(false);
    return (
    <header
        data-testid="site-header"
        className="sticky top-0 z-50 backdrop-blur-xl bg-[#F5F0EB]/70 border-b border-black/5"
    >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
            <a href="#top" data-testid="header-logo" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                <img src="/assets/7cbc9d81347edca6.jpg" alt="SDB Plantation" className="h-7 sm:h-11 w-auto object-contain rounded" />
                <span className="flex flex-col leading-none">
                    <span className="font-display text-sm sm:text-2xl tracking-tighter whitespace-nowrap">
                        SDB <span className="italic text-[#415D43]">Plantation</span>
                    </span>
                    <span className="font-mono-utility text-[12px] sm:text-[12px] uppercase tracking-[0.22em] text-[#C9A227] mt-1 whitespace-nowrap">
                        {t.logoTag}
                    </span>
                </span>
            </a>
            <nav className="hidden xl:flex items-center gap-5 font-mono-utility text-[11px] uppercase tracking-[0.15em] text-[#5C504A] whitespace-nowrap">
                {NAV.map((n, i) => (
                    <a
                        key={n.href}
                        href={n.href}
                        data-testid={`nav-${n.href.slice(1)}`}
                        className="hover:text-[#1A2F1E] transition-colors duration-200"
                    >
                        {t.nav[i]}
                    </a>
                ))}
            </nav>
            <div className="flex items-center gap-1.5 sm:gap-3">
                <button
                    type="button"
                    data-testid="lang-toggle"
                    onClick={toggle}
                    aria-label="EN / ಕನ್ನಡ: switch language"
                    className="hidden sm:flex items-center gap-1.5 border border-[#3B2F2F]/25 rounded-full px-2.5 sm:px-3 py-2 text-xs font-medium hover:border-[#1A2F1E] hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
                >
                    <Languages size={14} />
                    <span className="hidden sm:inline">{t.toggleLabel}</span>
                </button>
                <a
                    href={`tel:${BUSINESS.founder.tel}`}
                    data-testid="header-call-cta"
                    onClick={() => track("call_click", { source: "header" })}
                    className="hidden lg:flex items-center gap-2 whitespace-nowrap border border-[#3B2F2F]/25 rounded-full px-4 py-2 text-sm hover:border-[#1A2F1E] hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
                >
                    <Phone size={14} />
                    <span>{BUSINESS.founder.display}</span>
                </a>
                <a
                    href={waLink("Hi SDB Plantation, I'd like to place an order.")}
                    data-testid="header-whatsapp-cta"
                    onClick={() => track("whatsapp_click", { source: "header" })}
                    className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap bg-[#25D366] text-white rounded-full px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-medium hover:bg-[#1DA851] transition-colors duration-200"
                >
                    <MessageCircle size={14} />
                    <span className="sm:hidden">WhatsApp</span>
                    <span className="hidden sm:inline">{t.orderWhatsapp}</span>
                </a>
                <button
                    type="button"
                    data-testid="mobile-menu-btn"
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((o) => !o)}
                    className="xl:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-[#3B2F2F]/25 rounded-full hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
                >
                    {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>
        </div>
        {menuOpen && (
            <nav id="mobile-navigation" data-testid="mobile-menu" className="xl:hidden border-t border-black/5 bg-[#F5F0EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col divide-y divide-[#3B2F2F]/10">
                    {NAV.map((n, i) => (
                        <a
                            key={n.href}
                            href={n.href}
                            data-testid={`mobile-nav-${n.href.slice(1)}`}
                            onClick={() => setMenuOpen(false)}
                            className="py-3.5 font-mono-utility text-sm uppercase tracking-[0.15em] text-[#3B2F2F] hover:text-[#415D43] transition-colors duration-200"
                        >
                            {t.nav[i]}
                        </a>
                    ))}
                    <button
                        type="button"
                        data-testid="mobile-nav-lang"
                        onClick={toggle}
                        className="py-3.5 flex items-center gap-2 font-mono-utility text-sm uppercase tracking-[0.15em] text-[#3B2F2F] text-left"
                    >
                        <Languages size={14} /> {t.toggleLabel}
                    </button>
                    <a
                        href={`tel:${BUSINESS.founder.tel}`}
                        data-testid="mobile-nav-call"
                        onClick={() => { setMenuOpen(false); track("call_click", { source: "mobile_menu" }); }}
                        className="py-3.5 flex items-center gap-2 font-mono-utility text-sm uppercase tracking-[0.15em] text-[#415D43]"
                    >
                        <Phone size={14} /> {BUSINESS.founder.display}
                    </a>
                </div>
            </nav>
        )}
    </header>
    );
};

export default Header;
