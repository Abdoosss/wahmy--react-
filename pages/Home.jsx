import Section from "../src/components/Section";
import ProductCard from "../src/components/ProductCard";
import Hero from "../src/components/Hero";
import { motion } from "framer-motion";
import PromoMarquee from "../src/components/PromoMarquee";
import SectionIndulgence from "../src/components/SectionIndulgence";
import BestSeller from "../src/components/BestSeller";
import IceCreamRed from "../src/components/IceCreamRed";



export default function Home({ filtered, onAddToCart, onToggleWishlist, wishlist }) {
return (
<>
<Hero />
<PromoMarquee />
<SectionIndulgence />
<BestSeller />
<IceCreamRed />
<PromoMarquee />
<Section title="Popular Picks" subtitle="Search & Filter above to refine the list.">
<motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
{filtered.map((it) => (
<ProductCard key={it.id} item={it} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} wished={!!wishlist.find((w) => w.id === it.id)} />
))}
</motion.div>
</Section>
</>
);
}