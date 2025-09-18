import Section from "../src/components/Section";
import ProductCard from "../src/components/ProductCard";
import { motion } from "framer-motion";

export default function MenuPage({ filtered, onAddToCart, onToggleWishlist, wishlist }) {
    // Group products by category
    const groupedProducts = filtered.reduce((acc, product) => {
        const category = product.category || 'other';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(product);
        return acc;
    }, {});

    // Category display names
    const categoryNames = {
        burgers: "Burgers",
        chicken: "Chicken",
        vegetarian: "Vegetarian",
        sides: "Sides",
        other: "Other"
    };

    return (
        <div className="space-y-16">
            {Object.entries(groupedProducts).map(([category, products]) => (
                <Section 
                    key={category}
                    title={categoryNames[category] || category} 
                    subtitle={`Delicious ${categoryNames[category] || category.toLowerCase()} options`}
                >
                    <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((item) => (
                            <ProductCard 
                                key={item.id} 
                                item={item} 
                                onAddToCart={onAddToCart} 
                                onToggleWishlist={onToggleWishlist} 
                                wished={!!wishlist.find((w) => w.id === item.id)} 
                            />
                        ))}
                    </motion.div>
                </Section>
            ))}
        </div>
    );
}