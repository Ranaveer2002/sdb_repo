export const BUSINESS = {
    name: "SDB Plantation",
    whatsappNumber: "918553334247",
    founder: { label: "Founder", name: "Sushilkumar Srimale", display: "+91 85533 34247", tel: "+918553334247", wa: "918553334247" },
    cofounder: { label: "Co-founder", name: "Akashkumar Srimale", display: "+91 88928 01022", tel: "+918892801022", wa: "918892801022" },
    address:
        "Near Sri Navdurga Temple, Mohan Raj Layout, Sathanur Village, Jala Hobli, Srinivaspur, Bengaluru, Karnataka",
    hours: "Mon–Sun · 6:00 AM – 8:00 PM",
    instagram: "https://www.instagram.com/sdb_plantation",
    mapsEmbed:
        "https://www.google.com/maps?q=Near%20Sri%20Navdurga%20Temple%2C%20Mohan%20Raj%20Layout%2C%20Sathanur%20Village%2C%20Jala%20Hobli%2C%20Srinivaspur%2C%20Bengaluru%2C%20Karnataka&output=embed",
};

export const waLink = (message, number = BUSINESS.whatsappNumber) =>
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const openWaUrl = (url) => {
    const u = new URL(url);
    window.open(u.href, "_blank", "noopener,noreferrer");
};

const FBQ_MAP = {
    whatsapp_click: "Contact",
    call_click: "Contact",
    instagram_click: "Contact",
    quote_submit: "Lead",
    gallery_open: "ViewContent",
};

export const track = (event, params = {}) => {
    if (typeof window !== "undefined") {
        if (window.gtag) window.gtag("event", event, params);
        if (window.fbq && FBQ_MAP[event]) window.fbq("track", FBQ_MAP[event], params);
    }
};
