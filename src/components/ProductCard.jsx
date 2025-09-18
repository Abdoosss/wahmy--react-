import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";


export default function ProductCard({ item, onAddToCart, onToggleWishlist, wished }) {
const { isDarkMode } = useTheme();

return (
<motion.div 
  layout 
  initial={{ y: 20, opacity: 0 }} 
  whileInView={{ y: 0, opacity: 1 }} 
  viewport={{ once: true, amount: 0.2 }} 
  className={`group rounded-2xl border shadow-sm transition hover:shadow-md ${
    isDarkMode 
      ? 'border-red-800 bg-red-600' 
      : 'border-red-200 bg-red-600'
  }`}
>
<div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
<img src={item.img} alt={item.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
</div>
<div className="space-y-2 p-4">
<div className="flex items-start justify-between gap-2">
<h3 className="text-base font-semibold text-white">{item.title}</h3>
<button onClick={() => onToggleWishlist(item)} className={`rounded-full p-2 transition ${wished ? "text-white" : "text-white hover:bg-red-500"}`} aria-label="Wishlist">
<Heart size={18} fill={wished ? "currentColor" : "none"} />
</button>
</div>
<p className="text-sm text-white">{item.desc}</p>
<div className="flex items-center justify-between pt-1 bg-red-700 p-3 rounded-lg">
<span className="text-[15px] font-bold text-white">EGP {item.price}</span>
<button onClick={() => onAddToCart(item)} className="rounded-full bg-white px-3 py-1.5 text-xs text-red-600 hover:bg-gray-100 font-semibold">Add to Cart</button>
</div>
</div>
</motion.div>
);
}