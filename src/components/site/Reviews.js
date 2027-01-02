import { useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { toast } from "sonner";
import { waLink, openWaUrl } from "@/lib/site";
import { useLang } from "@/lib/i18n";

// Add only real reviews, with the customer's permission: { id, name, business, text, rating }
const REVIEWS = [];
const emptyForm = { name: "", business: "", text: "", rating: 5 };

const Stars = ({ n }) => (
    <div className="flex gap-0.5 text-[#F4C936]">
        {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={13} fill={i < n ? "currentColor" : "none"} strokeWidth={1.5} className={i < n ? "" : "text-[#3B2F2F]/25"} />
        ))}
    </div>
);

const Reviews = () => {
    const { t } = useLang();
    const [form, setForm] = useState(emptyForm);

    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const onSubmit = (e) => {
        e.preventDefault();
        const msg = [
            "Hi SDB Plantation, here is my review.",
            `Name: ${form.name}`,
            `Business: ${form.business}`,
            `Rating: ${form.rating}/5`,
            `Review: ${form.text}`,
        ].join("\n");
        openWaUrl(waLink(msg));
        toast(t.reviewThanks);
    };

    return (
        <section id="reviews" data-testid="reviews-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div>
                    <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
                        {t.reviewsEyebrow}
                    </p>
                    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter">
                        {t.reviewsTitleA} <span className="italic text-[#415D43]">{t.reviewsTitleB}</span>
                    </h2>
                </div>
                {REVIEWS.length > 0 && (<p data-testid="reviews-count" className="font-mono-utility text-[11px] uppercase tracking-[0.25em] text-[#5C504A] border border-[#3B2F2F]/15 rounded-full px-4 py-2 w-fit">
                    {t.reviewsCount.replace("{n}", REVIEWS.length)}
                </p>)}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <motion.form
                    onSubmit={onSubmit}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6 }}
                    data-testid="review-form"
                    className="flex flex-col gap-4 border-2 border-dashed border-[#415D43]/40 bg-[#EAE3D9] p-7 h-full"
                >
                    <h3 className="font-display text-2xl tracking-tight">{t.reviewFormTitle}</h3>
                    <input required aria-label={t.phReviewName} data-testid="review-name" className="input-earthy" placeholder={t.phReviewName} value={form.name} onChange={set("name")} />
                    <input aria-label={t.phReviewBiz} data-testid="review-biz" className="input-earthy" placeholder={t.phReviewBiz} value={form.business} onChange={set("business")} />
                    <textarea required aria-label={t.phReviewText} data-testid="review-text" className="input-earthy min-h-[90px]" placeholder={t.phReviewText} value={form.text} onChange={set("text")} />
                    <select data-testid="review-rating" aria-label="Star rating" className="input-earthy" value={form.rating} onChange={set("rating")}>
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
                    </select>
                    <button
                        type="submit"
                        data-testid="review-submit-btn"
                        className="mt-auto inline-flex items-center justify-center gap-2 bg-[#1A2F1E] text-[#F4C936] rounded-full px-6 py-3.5 font-mono-utility text-[11px] uppercase tracking-[0.25em] hover:bg-[#415D43] transition-colors duration-200"
                    >
                        {t.reviewSubmit}
                    </button>
                </motion.form>
                {REVIEWS.map((r, i) => (
                    <motion.figure
                        key={r.id}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.08 }}
                        data-testid={`review-card-${i}`}
                        className="flex flex-col border border-[#3B2F2F]/15 bg-[#F5F0EB] p-7 h-full"
                    >
                        <div className="flex items-center justify-between mb-5">
                            <Quote size={22} strokeWidth={1.5} className="text-[#415D43]" />
                            <Stars n={r.rating} />
                        </div>
                        <blockquote className="font-display italic text-lg leading-relaxed mb-6 flex-1">
                            “{r.text}”
                        </blockquote>
                        <figcaption className="font-mono-utility text-[12px] uppercase tracking-[0.25em] text-[#5C504A]">
                            <span className="text-[#1A2F1E]">{r.name}</span>{r.business ? ` — ${r.business}` : ""}
                        </figcaption>
                    </motion.figure>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
