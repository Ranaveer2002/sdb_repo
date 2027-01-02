import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { BUSINESS, waLink, openWaUrl, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const BUSINESS_TYPE_VALUES = ["Retail shop", "Juice / fruit stall", "Hotel / caterer", "Temple / event", "Reseller / mandi", "Other"];
const VARIETY_VALUES = ["Robusta", "Yelakki", "Nendran", "Red Banana", "Mixed lot"];

const initial = { name: "", phone: "", businessType: "", variety: "", quantity: "", notes: "" };

const PersonCard = ({ person, testid }) => (
    <div data-testid={testid} className="border border-[#3B2F2F]/15 p-6 flex flex-col gap-3">
        <p className="font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#415D43]">{person.label}</p>
        <p className="text-base font-medium text-[#3B2F2F]">{person.name}</p>
        <p className="font-display text-2xl tracking-tight">{person.display}</p>
        <div className="flex gap-2">
            <a
                href={`tel:${person.tel}`}
                data-testid={`${testid}-call`}
                onClick={() => track("call_click", { source: `contact_${person.label.toLowerCase()}` })}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-[#1A2F1E] rounded-full px-4 py-2.5 text-sm hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
            >
                <Phone size={14} /> Call
            </a>
            <a
                href={waLink("Hi, I'm reaching out from the SDB Plantation website.", person.wa)}
                data-testid={`${testid}-whatsapp`}
                onClick={() => track("whatsapp_click", { source: `contact_${person.label.toLowerCase()}` })}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full px-4 py-2.5 text-sm hover:bg-[#1DA851] transition-colors duration-200"
            >
                <MessageCircle size={14} /> WhatsApp
            </a>
        </div>
    </div>
);

const Contact = () => {
    const { t } = useLang();
    const [form, setForm] = useState(initial);
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [lastMsg, setLastMsg] = useState("");

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const onSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        track("quote_submit", { variety: form.variety, business_type: form.businessType });
        const msg = [
            "Hi SDB Plantation, I'd like a quote.",
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Business: ${form.businessType}`,
            `Variety: ${form.variety}`,
            `Quantity: ${form.quantity}`,
            form.notes ? `Notes: ${form.notes}` : null,
        ].filter(Boolean).join("\n");
        setLastMsg(msg);
        openWaUrl(waLink(msg));
        setSending(false);
        setSubmitted(true);

    };

    return (
        <section id="contact" data-testid="contact-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
                {t.chDeal}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mb-12">
                {t.contactTitleA} <span className="italic text-[#415D43]">{t.contactTitleB}</span>
            </h2>
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch"
            >
                <div data-testid="quote-form-wrapper" className="border border-[#3B2F2F]/15 p-7 sm:p-10 bg-[#F5F0EB] h-full flex flex-col">
                    {submitted ? (
                        <div data-testid="quote-success" className="flex-1 flex flex-col items-start justify-center gap-4 py-10">
                            <CheckCircle2 size={40} className="text-[#415D43]" />
                            <h3 className="font-display text-3xl tracking-tight">{t.successTitle}</h3>
                            <p className="text-sm text-[#5C504A] leading-relaxed">
                                {t.successText}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <a
                                    href={waLink(lastMsg || "Hi Akash, I just sent a quote request from the website.", BUSINESS.cofounder.wa)}
                                    data-testid="resend-akash"
                                    onClick={() => track("whatsapp_click", { source: "form_resend_akash" })}
                                    className="inline-flex items-center gap-2 bg-[#25D366] text-white rounded-full px-5 py-2.5 text-sm hover:bg-[#1DA851] transition-colors duration-200"
                                >
                                    <MessageCircle size={14} /> WhatsApp Akash
                                </a>
                                <a
                                    href={waLink(lastMsg || "Hi Sushil, I just sent a quote request from the website.", BUSINESS.founder.wa)}
                                    data-testid="resend-sushil"
                                    onClick={() => track("whatsapp_click", { source: "form_resend_sushil" })}
                                    className="inline-flex items-center gap-2 border border-[#1A2F1E] rounded-full px-5 py-2.5 text-sm hover:bg-[#1A2F1E] hover:text-[#F5F0EB] transition-colors duration-200"
                                >
                                    <MessageCircle size={14} /> WhatsApp Sushil
                                </a>
                            </div>
                            <button
                                type="button"
                                data-testid="quote-again-btn"
                                onClick={() => { setSubmitted(false); setForm(initial); }}
                                className="mt-2 border border-[#1A2F1E] rounded-full px-6 py-3 font-mono-utility text-[11px] uppercase tracking-[0.2em] hover:bg-[#1A2F1E] hover:text-[#F4C936] transition-colors duration-200"
                            >
                                {t.again}
                            </button>
                        </div>
                    ) : (
                        <form data-testid="quote-form" onSubmit={onSubmit} className="flex flex-col gap-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <input required aria-label={t.phName} autoComplete="name" data-testid="quote-name" className="input-earthy" placeholder={t.phName} value={form.name} onChange={set("name")} />
                                <input required aria-label={t.phPhone} autoComplete="tel" minLength={7} maxLength={25} data-testid="quote-phone" className="input-earthy" placeholder={t.phPhone} type="tel" value={form.phone} onChange={(e) => {
                                    const digits = e.target.value.replace(/\D/g, "").length;
                                    e.target.setCustomValidity(digits < 7 || digits > 15 ? t.phPhone : "");
                                    set("phone")(e);
                                }} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <select required data-testid="quote-business-type" aria-label="Business type" className="input-earthy" value={form.businessType} onChange={set("businessType")}>
                                    <option value="" disabled>{t.phBusiness}</option>
                                    {BUSINESS_TYPE_VALUES.map((b, i) => <option key={b} value={b}>{t.businessTypes[i]}</option>)}
                                </select>
                                <select required data-testid="quote-variety" aria-label="Banana variety" className="input-earthy" value={form.variety} onChange={set("variety")}>
                                    <option value="" disabled>{t.phVariety}</option>
                                    {VARIETY_VALUES.map((v, i) => <option key={v} value={v}>{t.varietyOptions[i]}</option>)}
                                </select>
                            </div>
                            <input required aria-label={t.phQty} data-testid="quote-quantity" className="input-earthy" placeholder={t.phQty} value={form.quantity} onChange={set("quantity")} />
                            <textarea aria-label={t.phNotes} data-testid="quote-notes" className="input-earthy min-h-[100px]" placeholder={t.phNotes} value={form.notes} onChange={set("notes")} />
                            <button
                                type="submit"
                                data-testid="quote-submit-btn"
                                disabled={sending}
                                className="inline-flex items-center justify-center gap-2 bg-[#1A2F1E] text-[#F4C936] rounded-full px-8 py-4 font-mono-utility text-[11px] uppercase tracking-[0.25em] hover:bg-[#415D43] transition-colors duration-200 disabled:opacity-60"
                            >
                                {sending ? t.sending : t.submit}
                            </button>
                            <p className="text-base text-[#5C504A]">
                                {t.formNote}
                            </p>
                            <div className="mt-6 border-t border-[#3B2F2F]/15 pt-6 flex flex-col gap-4">
                                <p className="font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#415D43]">
                                    {t.perksTitle}
                                </p>
                                {t.perks.map((p, i) => (
                                    <div key={p} data-testid={`perk-${i}`} className="flex items-start gap-3">
                                        <span className="font-mono-utility text-xs text-[#F4C936] bg-[#1A2F1E] rounded-full w-6 h-6 flex items-center justify-center shrink-0">
                                            {i + 1}
                                        </span>
                                        <p className="text-base text-[#5C504A] leading-relaxed">{p}</p>
                                    </div>
                                ))}
                            </div>
                        </form>
                    )}
                </div>
                <div className="flex flex-col gap-5">
                    <PersonCard person={BUSINESS.founder} testid="contact-founder" />
                    <PersonCard person={BUSINESS.cofounder} testid="contact-cofounder" />
                    <div className="border border-[#3B2F2F]/15 p-6 flex flex-col gap-3">
                        <p data-testid="contact-address" className="flex items-start gap-2.5 text-sm leading-relaxed">
                            <MapPin size={16} className="text-[#415D43] shrink-0 mt-0.5" />
                            {BUSINESS.address}
                        </p>
                        <p data-testid="contact-hours" className="flex items-center gap-2.5 text-sm">
                            <Clock size={16} className="text-[#415D43] shrink-0" />
                            {BUSINESS.hours}
                        </p>
                    </div>
                    <div data-testid="contact-map" className="border border-[#3B2F2F]/15 overflow-hidden aspect-[4/3]">
                        <iframe
                            title="SDB Plantation location map"
                            src={BUSINESS.mapsEmbed}
                            className="w-full h-full grayscale-[35%]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
