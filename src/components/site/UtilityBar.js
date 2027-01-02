import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";
import { MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { useLang } from "@/lib/i18n";

const UtilityBar = () => {
    const { t } = useLang();
    const getHour = () => Number(new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata", hour: "2-digit", hourCycle: "h23"
    }).format(new Date()));
    const [hour, setHour] = useState(getHour);
    useEffect(() => {
        const timer = setInterval(() => setHour(getHour()), 60000);
        return () => clearInterval(timer);
    }, []);
    const isOpen = hour >= 6 && hour < 20;
    return (
    <div data-testid="utility-bar" className="bg-[#1A2F1E] text-[#F5F0EB] font-mono-utility text-xs sm:text-sm overflow-hidden">
        <Marquee speed={35} gradient={false} pauseOnHover={false} className="py-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="flex items-center">
                    <span data-testid={i === 0 ? "utility-bar-address" : undefined} className="flex items-center gap-2 mx-8 whitespace-nowrap">
                        <MapPin size={13} className="text-[#F4C936] shrink-0" />
                        {BUSINESS.address}
                    </span>
                    <span className="text-[#F4C936]/70">•</span>
                    <span data-testid={i === 0 ? "open-now-badge" : undefined} className="flex items-center gap-2 mx-8 whitespace-nowrap">
                        <span className={`w-1.5 h-1.5 rounded-full ${isOpen ? "bg-[#25D366] animate-pulse" : "bg-red-400"}`} />
                        {isOpen ? t.openNow : t.closedNow}
                    </span>
                    <span className="text-[#F4C936]/70">•</span>
                    <span data-testid={i === 0 ? "utility-bar-hours" : undefined} className="flex items-center gap-2 mx-8 whitespace-nowrap">
                        <Clock size={13} className="text-[#F4C936] shrink-0" />
                        {t.hours}
                    </span>
                    <span className="text-[#F4C936]/70">•</span>
                </span>
            ))}
        </Marquee>
    </div>
    );
};

export default UtilityBar;
