import { useEffect } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n";
import { openWaUrl } from "@/lib/site";
import UtilityBar from "@/components/site/UtilityBar";
import FestivalBanner from "@/components/site/FestivalBanner";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Ticker from "@/components/site/Ticker";
import QuoteStrip from "@/components/site/QuoteStrip";
import TrustStrip from "@/components/site/TrustStrip";
import Varieties from "@/components/site/Varieties";
import HowWeWork from "@/components/site/HowWeWork";
import ServeWhy from "@/components/site/ServeWhy";
import Gallery from "@/components/site/Gallery";
import DailyRates from "@/components/site/DailyRates";
import OwnersStory from "@/components/site/OwnersStory";
import Reviews from "@/components/site/Reviews";
import DayCounter from "@/components/site/DayCounter";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import StickyWhatsApp from "@/components/site/StickyWhatsApp";

function App() {
    useEffect(() => {
        const handleExternalLink = (event) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
            if (!link) return;
            if (link.href.startsWith("https://wa.me/")) {
                event.preventDefault();
                openWaUrl(link.href);
            } else if (link.href.startsWith("https://www.instagram.com/")) {
                event.preventDefault();
                window.open(link.href, "_blank", "noopener,noreferrer");
            }
        };
        document.addEventListener("click", handleExternalLink);
        return () => document.removeEventListener("click", handleExternalLink);
    }, []);

    useEffect(() => {
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <LanguageProvider>
        <div data-testid="sdb-site" className="bg-[#F5F0EB] text-[#3B2F2F] overflow-x-clip">
            <div className="grain-overlay" />
            <FestivalBanner />
            <UtilityBar />
            <Header />
            <main>
                <Hero />
                <Ticker />
                <QuoteStrip />
                <TrustStrip />
                <Varieties />
                <HowWeWork />
                <ServeWhy />
                <DailyRates />
                <OwnersStory />
                <Gallery />
                <Reviews />
                <Contact />
                <DayCounter />
            </main>
            <Footer />
            <StickyWhatsApp />
            <Toaster position="bottom-center" />
        </div>
        </LanguageProvider>
    );
}

export default App;
