import React from "react";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import vector1 from "../assets/Vector 1.png";
import img7 from "../assets/7.png";

/** Replace these with your transparent PNGs for perfect overlap */
const TRIO = [
    img7,
];

const SINGLE =
    img1;
export default function IceCreamRed() {
    return (
        <section className="bg-theme-primary text-theme-primary pt-10 transition-colors duration-300">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 md:py-12 lg:py-16">
                {/* Top banner section with Vector background */}
                <div className="relative overflow-visible mb-16">
                    {/* Vector 1.png as background extending beyond top */}
                    <div className="absolute -top-10 left-0 right-0">
                        <img
                            src={vector1}
                            alt=""
                            className="w-full h-auto object-contain"
                            draggable="false"
                        />
                    </div>
                    
                    {/* Content container */}
                    <div className="relative z-10 px-4 sm:px-8 py-6 sm:py-8 md:px-12 md:py-12">
                        <div className="grid items-start gap-6 sm:gap-8 md:grid-cols-12">
                            {/* Left headline */}
                            <div className="md:col-span-5 -mt-4 sm:-mt-6 md:-mt-8 text-center md:text-left">
                                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-theme-primary transition-colors duration-300">
                                    The perfect
                                    <br />
                                    burger
                                    <br />
                                    experience
                                </h2>
                            </div>

                            {/* Right single image */}
                            <div className="relative md:col-span-7 order-first md:order-none">
                                <div className="relative mx-auto flex max-w-[280px] sm:max-w-[400px] md:max-w-[600px] items-center justify-center">
                                    <img
                                        src={TRIO[0]}
                                        alt=""
                                        className="h-48 sm:h-64 md:h-80 lg:h-96 w-auto select-none drop-shadow-lg relative -top-12 sm:-top-16 md:-top-24 lg:-top-48"
                                        draggable="false"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="grid items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
                    {/* Left column - stacked headline */}
                    <div className="lg:col-span-4 text-center lg:text-left">
                        <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.95] text-red-700">
                            JUICY
                            <br />
                            LAYERS
                            <br />
                            FRESH
                            <br />
                            TASTE
                        </h3>

                        <div className="mt-6 sm:mt-8 max-w-xs mx-auto lg:mx-0">
                            <p className="font-semibold text-red-700 text-base sm:text-lg">
                                Indulge in Every Bite
                            </p>
                            <p className="mt-2 sm:mt-3 text-red-600 leading-relaxed text-sm sm:text-base">
                                Burgers that satisfy, made with premium ingredients.
                            </p>
                        </div>
                    </div>

                    {/* Center image */}
                    <div className="order-first flex justify-center lg:order-none lg:col-span-4">
                        <img
                            src={SINGLE}
                            alt="Signature burger"
                            className="h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] w-auto select-none drop-shadow-2xl"
                            draggable="false"
                        />
                    </div>

                    {/* Right column - content blocks */}
                    <div className="lg:col-span-4 text-center lg:text-left">
                        <div className="space-y-6 sm:space-y-8">
                            <div>
                                <p className="font-semibold text-red-700 text-base sm:text-lg">
                                    Indulge in Every Bite
                                </p>
                                <p className="mt-2 sm:mt-3 text-red-600 leading-relaxed text-sm sm:text-base">
                                    Take a bite, taste the flavor. Our burgers made with fresh
                                    ingredients are the perfect escape from the ordinary.
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold text-red-700 text-base sm:text-lg">Build Your Burger</p>
                                <p className="mt-2 sm:mt-3 text-red-600 leading-relaxed text-sm sm:text-base">
                                    Take a bite, taste the flavor. Our burgers made with fresh
                                    ingredients are the perfect escape from the ordinary.
                                </p>
                            </div>

                            <a
                                href="#menu"
                                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full bg-red-600 px-4 sm:px-6 py-2 sm:py-3 text-white font-semibold transition-all duration-300 hover:bg-red-700 hover:scale-105 active:scale-95 text-sm sm:text-base"
                            >
                                Explore Our Menu
                                <span className="grid h-5 w-5 sm:h-6 sm:w-6 place-items-center rounded-full bg-white/20">
                                    →
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
