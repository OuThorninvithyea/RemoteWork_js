
export function get_card_class_func(type, cardClass) {
    const verified = type && type.includes("verified") ? "verified" : "";
    const collapsible = type && type.includes("collapsible-card") ? "collapsible-card" : "";
    const ad = type === "ad" ? "ad" : "";
    return `${verified} ${ad} ${collapsible} ${cardClass || ""}`.trim();
}