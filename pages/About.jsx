import Section from "../src/components/Section";

export default function AboutPage() {
  return (
    <Section title="About Us" subtitle="BurgerHub – juicy burgers, warm vibes.">
      <div className="max-w-3xl space-y-6">
        <p className="text-lg text-theme-secondary leading-relaxed transition-colors duration-300">
          Welcome to BurgerHub, where every burger tells a story of passion, quality, and pure satisfaction. 
          We're more than just a burger joint – we're creators of delicious memories and moments of joy.
        </p>
        
        <p className="text-theme-secondary leading-relaxed transition-colors duration-300">
          Our journey began with a simple dream: to craft the most delicious, premium burgers 
          using only the finest ingredients. From classic beef to exotic flavors, each creation 
          is made with love and attention to detail.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mt-8">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-theme-primary transition-colors duration-300">Premium Quality</h3>
            <p className="text-theme-secondary transition-colors duration-300">
              Handcrafted with the finest ingredients and traditional methods passed down through generations.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-theme-primary transition-colors duration-300">Made with Love</h3>
            <p className="text-theme-secondary transition-colors duration-300">
              Every burger is prepared with passion and care for our community of burger lovers.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-theme-primary transition-colors duration-300">
          <h3 className="text-lg font-semibold text-theme-primary mb-4 transition-colors duration-300">Our Story</h3>
          <p className="text-theme-secondary leading-relaxed transition-colors duration-300">
            Founded in 2020, BurgerHub started as a small family business with big dreams. 
            Today, we continue to serve our community with the same dedication to quality 
            and innovation that has made us a beloved local favorite.
          </p>
        </div>
      </div>
    </Section>
  );
}