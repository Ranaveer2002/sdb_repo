import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, waLink, track } from "@/lib/site";

const StickyWhatsApp = () => (
    <>
        <a
            href={`tel:${BUSINESS.founder.tel}`}
            data-testid="sticky-call"
            aria-label="Call SDB Plantation"
            onClick={() => track("call_click", { source: "sticky" })}
            className="sticky-call"
        >
            <Phone size={24} />
        </a>
        <a
            href={waLink("Hi SDB Plantation, I'd like today's wholesale rates.")}
            data-testid="sticky-whatsapp"
            aria-label="Chat on WhatsApp"
            onClick={() => track("whatsapp_click", { source: "sticky" })}
            className="wa-pulse fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[80] w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1DA851] hover:scale-105 transition-all duration-200"
        >
            <MessageCircle size={26} />
        </a>
    </>
);

export default StickyWhatsApp;
