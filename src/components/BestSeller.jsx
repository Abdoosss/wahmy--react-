import React, { useState, useEffect, useRef } from "react";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";

const SLIDES = [
    {
        id: 1,
        title: "BEST SELLER",
        subtitle: "Double the Flavor",
        left: {
            heading: "BEEF DELUXE",
            text: "Premium beef patty with fresh vegetables and special sauce.",
            price: "EGP 60",
        },
        right: {
            heading: "CHEESE SPECIAL",
            text: "Double beef with melted cheddar and crispy bacon.",
            price: "EGP 75",
        },
        images: [img1, img2],
    },
    {
        id: 2,
        title: "BEST SELLER",
        subtitle: "Crispy & Juicy",
        left: {
            heading: "CHICKEN SUPREME",
            text: "Crispy chicken breast with lettuce and mayo.",
            price: "EGP 50",
        },
        right: {
            heading: "BACON SPECIAL",
            text: "Beef patty with crispy bacon and BBQ sauce.",
            price: "EGP 55",
        },
        images: [img3, img5],
    },
];

export default function BestSeller() {
    const [index, setIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [direction, setDirection] = useState(0); // -1 for prev, 1 for next
    const total = SLIDES.length;
    const slide = SLIDES[index];

    const go = (i, dir = 0) => {
        if (isAnimating) return;
        setDirection(dir);
        setIsAnimating(true);
        setIndex((p) => (i + total) % total);
    };
    
    const next = () => go(index + 1, 1);
    const prev = () => go(index - 1, -1);

    useEffect(() => {
        if (isAnimating) {
            const timer = setTimeout(() => setIsAnimating(false), 800);
            return () => clearTimeout(timer);
        }
    }, [isAnimating]);

    const dragRef = useRef(null);
    useEffect(() => {
        const el = dragRef.current;
        if (!el) return;

        let startX = 0;
        let isDown = false;

        const down = (e) => {
            if (isAnimating) return;
            isDown = true;
            startX = e.touches ? e.touches[0].clientX : e.clientX;
        };
        const up = () => (isDown = false);
        const move = (e) => {
            if (!isDown || isAnimating) return;
            const x = e.touches ? e.touches[0].clientX : e.clientX;
            const dx = x - startX;
            if (Math.abs(dx) > 50) {
                isDown = false;
                dx < 0 ? next() : prev();
            }
        };

        el.addEventListener("mousedown", down);
        el.addEventListener("mouseup", up);
        el.addEventListener("mouseleave", up);
        el.addEventListener("mousemove", move);
        el.addEventListener("touchstart", down, { passive: true });
        el.addEventListener("touchend", up, { passive: true });
        el.addEventListener("touchmove", move, { passive: true });
        return () => {
            el.removeEventListener("mousedown", down);
            el.removeEventListener("mouseup", up);
            el.removeEventListener("mouseleave", up);
            el.removeEventListener("mousemove", move);
            el.removeEventListener("touchstart", down);
            el.removeEventListener("touchend", up);
            el.removeEventListener("touchmove", move);
        };
    }, [index, isAnimating]);

    return (
        <section
            className="relative mx-auto max-w-7xl px-6 py-16 select-none"
            aria-label="Best sellers"
        >
            {/* Header */}
            <div className="relative text-center mb-16">
                <div className="inline-block">
                    <h2 className="font-['Baloo_2'] text-5xl md:text-7xl font-extrabold tracking-wider text-red-700 mb-4">
                        {slide.title}
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
                </div>
                <p className="font-['Inter'] mt-6 text-lg md:text-xl text-theme-secondary font-medium transition-colors duration-300">
                    {slide.subtitle}
                </p>
            </div>

            {/* Main Content */}
            <div
                ref={dragRef}
                className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-12 lg:gap-16 min-h-[500px] lg:min-h-[600px]"
            >
                {/* LEFT Product Card */}
                <div
                    className={`relative transition-all duration-700 ease-out ${
                        isAnimating
                            ? direction === 1
                                ? "opacity-0 -translate-x-8 scale-95"
                                : "opacity-0 translate-x-8 scale-95"
                            : "opacity-100 translate-x-0 scale-100"
                    }`}
                    style={{ transitionDelay: isAnimating ? "0ms" : "100ms" }}
                >
                    <div className="group relative">
                        <div className="relative bg-gradient-to-br from-red-600 to-red-700 text-white p-8 lg:p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>
                            <div className="relative z-10">
                                <h3 className="font-['Baloo_2'] font-extrabold text-2xl lg:text-3xl tracking-wide mb-4">
                                    {slide.left?.heading || "COFFEE CARAMEL"}
                                </h3>
                                <p className="font-['Inter'] text-base lg:text-lg leading-relaxed mb-6 text-red-100">
                                    {slide.left?.text || "Your drink becomes special with a creamy ice cream touch."}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="font-['Baloo_2'] text-3xl font-bold text-white">
                                        {slide.left?.price || "$4.99"}
                                    </span>
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a href="#menu" className="absolute -right-6 -bottom-6 h-20 w-20 lg:h-24 lg:w-24 rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white font-bold text-xs lg:text-sm shadow-2xl grid place-items-center hover:scale-110 transition-transform duration-300 group-hover:shadow-3xl">
                            <div className="text-center">
                                <div className="font-['Baloo_2'] font-extrabold">BUY</div>
                                <div className="font-['Baloo_2'] font-extrabold">NOW</div>
                            </div>
                        </a>
                    </div>
                </div>

                {/* IMAGE Gallery */}
                <div
                    className={`relative order-first lg:order-none transition-all duration-700 ease-out ${
                        isAnimating
                            ? direction === 1
                                ? "opacity-0 scale-90 translate-y-4"
                                : "opacity-0 scale-90 -translate-y-4"
                            : "opacity-100 scale-100 translate-y-0"
                    }`}
                    style={{ transitionDelay: isAnimating ? "0ms" : "200ms" }}
                >
                    <div className="relative w-full mx-auto">
                        <div className="flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-8">
                            {slide.images?.slice(0, 2).map((src, i) => (
                                <div
                                    key={i}
                                    className={`relative group ${
                                        i === 0 ? "lg:rotate-[-8deg]" : "lg:rotate-[8deg]"
                                    } transition-transform duration-500 hover:rotate-0`}
                                >
                                    <div className="relative w-full max-w-[280px] lg:max-w-[320px]">
                                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-3xl blur-xl scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                                        <img
                                            src={src}
                                            alt={`Best seller ${i + 1}`}
                                            className="relative w-full max-h-[300px] lg:max-h-[380px] object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                                            draggable={false}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT Product Card */}
                <div
                    className={`relative transition-all duration-700 ease-out ${
                        isAnimating
                            ? direction === 1
                                ? "opacity-0 translate-x-8 scale-95"
                                : "opacity-0 -translate-x-8 scale-95"
                            : "opacity-100 translate-x-0 scale-100"
                    }`}
                    style={{ transitionDelay: isAnimating ? "0ms" : "300ms" }}
                >
                    <div className="group relative">
                        <div className="relative bg-gradient-to-br from-red-600 to-red-700 text-white p-8 lg:p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>
                            <div className="relative z-10">
                                <h3 className="font-['Baloo_2'] font-extrabold text-2xl lg:text-3xl tracking-wide mb-4">
                                    {slide.right?.heading || "COFFEE CARAMEL"}
                                </h3>
                                <p className="font-['Inter'] text-base lg:text-lg leading-relaxed mb-6 text-red-100">
                                    {slide.right?.text || "Your drink becomes special with a creamy ice cream touch."}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="font-['Baloo_2'] text-3xl font-bold text-white">
                                        {slide.right?.price || "$4.99"}
                                    </span>
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a href="#menu" className="absolute -left-6 -bottom-6 h-20 w-20 lg:h-24 lg:w-24 rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white font-bold text-xs lg:text-sm shadow-2xl grid place-items-center hover:scale-110 transition-transform duration-300 group-hover:shadow-3xl">
                            <div className="text-center">
                                <div className="font-['Baloo_2'] font-extrabold">BUY</div>
                                <div className="font-['Baloo_2'] font-extrabold">NOW</div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>

            {/* Enhanced Controls */}
            <div className="relative mt-16 flex items-center justify-center gap-8">
                <button
                    aria-label="Previous"
                    onClick={prev}
                    disabled={isAnimating}
                    className="group relative px-6 py-3 rounded-full border-2 border-red-600 text-red-600 font-semibold text-sm hover:bg-red-600 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                >
                    <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                    </span>
                </button>

                <div className="flex items-center gap-3">
                    {Array.from({ length: total }).map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Go to slide ${i + 1}`}
                            onClick={() => go(i)}
                            disabled={isAnimating}
                            className={`h-4 w-4 rounded-full transition-all duration-300 hover:scale-125 disabled:cursor-not-allowed ${
                                i === index 
                                    ? "bg-gradient-to-r from-red-500 to-orange-500 shadow-lg" 
                                    : "bg-gray-300 hover:bg-gray-400"
                            }`}
                        />
                    ))}
                </div>

                <button
                    aria-label="Next"
                    onClick={next}
                    disabled={isAnimating}
                    className="group relative px-6 py-3 rounded-full border-2 border-red-600 text-red-600 font-semibold text-sm hover:bg-red-600 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                >
                    <span className="flex items-center gap-2">
                        Next
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                </button>
            </div>
        </section>
    );
}
