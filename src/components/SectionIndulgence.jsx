// src/components/SectionIndulgence.jsx
import { ArrowRight } from "lucide-react";
import drinkPng from "../assets/1.jpg"; // Using existing image from assets

export default function SectionIndulgence() {
    return (
        <section id="indulgence" className="bg-theme-primary transition-colors duration-300">
            <div className="mx-auto max-w-7xl grid grid-cols-12 items-center gap-6 px-4 py-12 md:py-16">
                {/* Left: copy */}
                <div className="col-span-12 md:col-span-6">
                    <h1
                        className="text-red-700 font-black leading-[0.95]
                       text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight"
                        style={{ fontFamily: "Fredoka, sans-serif" }}
                    >
                        Indulgence<br />every bite<br />and flavor
                    </h1>

                    <h3 className="mt-6 text-red-700 font-semibold text-lg md:text-xl">
                        More Than a Burger
                    </h3>

                    <p className="mt-2 max-w-[48ch] text-theme-secondary text-sm sm:text-base transition-colors duration-300">
                        Get the best of both worlds: juicy beef patties paired with fresh,
                        crispy vegetables. Flavor and satisfaction in every bite!
                    </p>

                    {/* CTA */}
                    <a
                        href="#menu"
                        className="mt-6 inline-flex items-center gap-3"
                        aria-label="Explore Your Tasty"
                    >
                        <span className="rounded-full bg-red-700 text-white px-5 py-3 text-sm font-medium">
                            Explore Our Menu
                        </span>
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-theme-primary ring-2 ring-red-700 transition-colors duration-300">
                            <ArrowRight className="h-4 w-4 text-red-700" />
                        </span>
                    </a>
                </div>

                {/* Right: product visual */}
                <div className="col-span-12 md:col-span-6 relative">
                    {/* اللوح الخلفي البيضاوي (أبيض بحافة/ظل أحمر خفيف) */}
                    <div
                        className="absolute right-3 top-6 hidden md:block h-[72%] w-48 rounded-[28px] bg-theme-primary transition-colors duration-300"
                        style={{ boxShadow: "inset 0 0 0 2px rgba(185,28,28,0.15)" }} // red-700 بـ 15%
                        aria-hidden
                    />
                    {/* الصورة + ظل بسيط */}
                    <div className="relative z-10 flex justify-center md:justify-end">
                        <img
                            src={drinkPng}
                            alt="Beef Deluxe Burger"
                            className="max-h-[420px] md:max-h-[520px] object-contain drop-shadow-md"
                            loading="eager"
                            decoding="async"
                        />
                    </div>

                    {/* الوسم الجانبي (COFFE CARAMEL) */}
                    <div className="absolute bottom-6 right-8 hidden md:block text-right">
                        <span
                            className="inline-block rounded-2xl bg-theme-primary px-4 py-3 text-red-700 font-bold tracking-widest transition-colors duration-300"
                            style={{ fontFamily: "Fredoka, sans-serif", letterSpacing: "0.15em" }}
                        >
                            BEEF<br />DELUXE
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
