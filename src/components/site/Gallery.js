import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Instagram } from "lucide-react";
import { BUSINESS, track } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const PHOTOS = [
    { src: "/assets/de278c3d07499389.jpg", alt: "Fresh banana bunches stacked on an SDB vehicle" },
    { src: "/assets/3203258f6e015301.jpg", alt: "Truck loaded with banana bunches at the godown" },
    { src: "/assets/88635b393395c214.jpg", alt: "Grading and crates inside the SDB godown" },
    { src: "/assets/453e4f559c3a8035.jpg", alt: "SDB delivery fleet parked inside the godown" },
    { src: "/assets/7684bfa428624393.jpg", alt: "SDB godown with cold rooms and dispatch bay" },
    { src: "/assets/f2dd7749a49acae2.jpg", alt: "Cold storage room with crated bananas at the SDB godown" },
    { src: "/assets/e0cf96e4fa755b0f.jpg", alt: "Early-morning dispatch, rain or shine" },
];

const Gallery = () => {
    const { t, lang } = useLang();
    const [open, setOpen] = useState(null);
    const trigger = useRef(null);

    useEffect(() => {
        if (open === null) return undefined;
        const onKey = (e) => {
            if (e.key === "Escape") setOpen(null);
            if (e.key === "Tab") e.preventDefault();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
            trigger.current?.focus();
        };
    }, [open]);

    return (
        <section id="gallery" data-testid="gallery-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <p className="font-mono-utility text-[11px] uppercase tracking-[0.3em] text-[#415D43] mb-4">
                {t.chGodown}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter mb-12">
                {t.galleryTitleA} <span className="italic text-[#415D43]">{t.galleryTitleB}</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {PHOTOS.map((p, i) => (
                    <button
                        key={p.src + i}
                        type="button"
                        data-testid={`gallery-tile-${i}`}
                        onClick={(event) => {
                            trigger.current = event.currentTarget;
                            setOpen(i);
                            track("gallery_open", { photo_index: i });
                        }}
                        className="group overflow-hidden aspect-square"
                    >
                        <img
                            src={p.src}
                            alt={p.alt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </button>
                ))}
            </div>
            <a
                href={BUSINESS.instagram}
                data-testid="instagram-teaser"
                onClick={() => track("instagram_click", { source: "gallery_teaser" })}
                className="mt-10 flex items-center justify-center gap-3 border border-[#3B2F2F]/15 bg-[#EAE3D9] py-5 px-6 font-mono-utility text-[11px] sm:text-xs uppercase tracking-[0.25em] hover:bg-[#1A2F1E] hover:text-[#F4C936] transition-colors duration-300"
            >
                <Instagram size={16} />
                {t.igTeaser}
            </a>

            <AnimatePresence>
                {open !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        data-testid="gallery-lightbox"
                        role="dialog"
                        aria-modal="true"
                        aria-label={t.galleryTitleB}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-10"
                        onClick={() => setOpen(null)}
                    >
                        <button
                            type="button"
                            data-testid="lightbox-close"
                            aria-label={lang === "kn" ? "ಮುಚ್ಚಿ" : "Close"}
                            autoFocus
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white transition-colors duration-200"
                            onClick={() => setOpen(null)}
                        >
                            <X size={28} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            src={PHOTOS[open].src}
                            alt={PHOTOS[open].alt}
                            className="max-w-full max-h-[80vh] object-contain"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
