import Marquee from "react-fast-marquee";
import { useLang } from "@/lib/i18n";

const Ticker = () => {
    const { t } = useLang();
    const items = t.ticker;
    return (
    <div
        data-testid="live-ticker"
        className="bg-[#EAE3D9] border-y border-black/10 py-3 font-mono-utility text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#3B2F2F]"
    >
        <Marquee speed={28} gradient={false} pauseOnHover>
            {items.map((item) => (
                <span key={item} className="mx-6 flex items-center gap-6 whitespace-nowrap">
                    {item}
                    <span className="text-[#415D43]">•</span>
                </span>
            ))}
        </Marquee>
    </div>
    );
};

export default Ticker;
