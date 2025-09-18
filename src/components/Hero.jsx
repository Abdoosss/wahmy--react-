// src/components/Hero.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel } from "swiper/modules";
import { motion } from "framer-motion";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";



const SLIDES = [
    {
        title: "BEEF\nDELUXE",
        desc: "Juicy beef patty with premium ingredients.",
        imgLeft:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
        imgRight:
            "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "DOUBLE\nCHEESE",
        desc: "Two beef patties with melted cheese.",
        imgLeft:
            img1,
        imgRight:
            img2,
    },
    {
        title: "CRISPY\nFRIES",
        desc: "Golden, salty, and dangerously addictive.",
        imgLeft:
            img3,
        imgRight:
            img5,
    },
];

export default function Hero() {
    
    return (
        <section className="relative bg-theme-primary transition-colors duration-300">
            <Swiper
                direction={"horizontal"}
                breakpoints={{ 768: { direction: "vertical" } }}
                slidesPerView={1}
                spaceBetween={0}
                navigation={{ enabled: true }}
                mousewheel={{ enabled: true, forceToAxis: true, releaseOnEdges: true }}
                // 👇 Put bullets in our custom container
                pagination={{ el: ".hero-pagination", clickable: true }}
                modules={[Navigation, Pagination, Mousewheel]}
                className="w-full h-[70vh] sm:h-[58vh] md:h-[56vh] lg:h-[64vh]"
            >
                {SLIDES.map((s, i) => (
                    <SwiperSlide key={i}>
                        {/* add bottom padding on mobile to avoid touching the bullets */}
                        <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-4 px-4 py-8 sm:py-10 md:py-12 lg:py-16
                            h-[62vh] sm:h-[58vh] md:h-[56vh] lg:h-[64vh] pb-14 md:pb-0">
                            {/* CENTER first on mobile */}
                            <div className="order-1 col-span-12 md:order-2 md:col-span-6 text-center">
                                <motion.h1
                                    key={s.title}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                    className="whitespace-pre-line font-black text-red-700
                             text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
                                    style={{ fontFamily: "Fredoka, sans-serif" }}
                                >
                                    {s.title}
                                </motion.h1>

                                <div className="mt-3 sm:mt-4 flex justify-center gap-3 sm:gap-4">
                                    <img
                                        src={s.imgLeft}
                                        alt=""
                                        className="h-40 w-28 sm:h-48 sm:w-36 md:h-60 md:w-44 lg:h-64 lg:w-48 rounded-3xl object-cover shadow"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <img
                                        src={s.imgRight}
                                        alt=""
                                        className="h-40 w-28 sm:h-48 sm:w-36 md:h-60 md:w-44 lg:h-64 lg:w-48 rounded-3xl object-cover shadow"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                            </div>

                            {/* LEFT copy */}
                            <div className="order-2 col-span-12 md:order-1 md:col-span-3 flex flex-col items-center md:items-start justify-center">
                                <h2 className="text-lg sm:text-xl font-bold text-theme-primary">Chill in Every Sip</h2>
                                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-theme-secondary max-w-[28ch] text-center md:text-left">
                                    {s.desc}
                                </p>
                                <a
                                    href="#menu"
                                    className="mt-3 sm:mt-4 inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-sm hover:shadow"
                                >
                                    Explore Your Time
                                    <span className="grid h-6 w-6 sm:h-7 sm:w-7 place-items-center rounded-full bg-neutral-900 text-white">
                                        →
                                    </span>
                                </a>
                            </div>

                            {/* RIGHT buy now */}
                            <div className="order-3 col-span-12 md:col-span-3 flex flex-col items-center">
                                <a
                                    href="#menu"
                                    className="relative block -translate-y-2 sm:-translate-y-4 rounded-[36px] bg-red-700 px-7 py-8 sm:px-8 sm:py-10 shadow-md"
                                >
                                    <span className="block text-center text-base sm:text-lg font-extrabold text-white leading-tight">
                                        BUY<br />NOW
                                    </span>
                                </a>
                                <p className="mt-4 sm:mt-5 text-xs sm:text-sm text-theme-secondary max-w-[240px] text-center">
                                    Your drink becomes special with a creamy ice cream touch.
                                </p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

                {/* 👇 External pagination element (inside Swiper but NOT overlaying content) */}
                <div className="hero-pagination" />
            </Swiper>
        </section>
    );
}
