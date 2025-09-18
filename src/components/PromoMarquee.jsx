// src/components/PromoMarquee.jsx
import { ArrowUpRight } from "lucide-react";

const items = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    text: "Delicious",
    badge: "50%",
}));

export default function PromoMarquee() {
    return (
        <div className="w-full bg-red-700">
            {/* full width theme strip */}
            <div className="overflow-hidden">
                <div className="my-2 bg-theme-primary py-2 transition-colors duration-300">
                    {/* prefer-reduced-motion: no animation */}
                    <div className="relative [@media(prefers-reduced-motion:reduce)]:[animation:none]">
                        {/* Track (duplicated) */}
                        <div className="flex w-max animate-marquee-left gap-10 pr-10">
                            {items.map((it) => (
                                <PromoItem key={`a-${it.id}`} {...it} />
                            ))}
                        </div>
                        <div
                            className="pointer-events-none absolute inset-0 flex w-max animate-marquee-left gap-10 pr-10"
                            aria-hidden="true"
                            style={{ transform: "translateX(100%)" }}
                        >
                            {items.map((it) => (
                                <PromoItem key={`b-${it.id}`} {...it} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function PromoItem({ text, badge }) {
    return (
        <div className="flex items-center gap-4 text-[15px]">
            <ArrowUpRight className="h-4 w-4 text-theme-primary transition-colors duration-300" />
            <span className="font-medium italic text-theme-primary transition-colors duration-300">{text}</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-red-700 text-[12px] font-bold text-white shadow-sm">
                {badge}
            </span>
        </div>
    );
}
