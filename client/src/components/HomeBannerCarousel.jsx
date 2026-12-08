import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import LottieAnimation from "@/components/LottieAnimation";
import heroShopping from "@/assets/animations/hero-shopping.json";
import heroFestive from "@/assets/animations/hero-christmas.json";
import heroDelivery from "@/assets/animations/hero-ecommerce.json";
import heroShoppingEcom from "@/assets/animations/shopping-bag.json";

const HERO_SLIDES = [
    {
    id: 1,
    badge: "Fast & Reliable",
    badgeClass: "bg-amber-100/90 border-amber-200 text-amber-800",
    title: "Free Shipping & COD",
    subtitle:
      "Enjoy free delivery on orders above ₹100 with Cash on Delivery available across India.",
    ctaText: "Browse All Products",
    category: "All",
    bgGradient: "bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100",
    animationData: heroShopping,
  },
  {
    id: 2,
    badge: "Festive Picks",
    badgeClass: "bg-rose-100/90 border-rose-200 text-rose-800",
    title: "Mega Christmas Sale",
    subtitle:
      "Refresh your living space and gift something memorable for every occasion.",
    ctaText: "Shop Home",
    category: "Home",
    bgGradient: "bg-gradient-to-br from-sky-50 via-rose-50 to-amber-50",
    animationData: heroFestive,
  },
  {
    id: 3,
    // badge: "Trending",
    // badgeClass: "bg-indigo-100/90 border-indigo-200 text-indigo-800",
    title: "Latest Collections",
    subtitle:
      "Latest trends and must-have products curated just for you. Discover what's new and grab them before they're gone!",
    ctaText: "Explore All",
    category: "All",
    bgGradient: "bg-gradient-to-br from-indigo-50 via-purple-50 to-sky-100",
    animationData: heroDelivery,
  },
  {
    id: 4,
    title: "Weekly Flash Deals",
    subtitle:
      "Handpicked bestsellers on clothing at unbeatable markdowns—grab top-rated picks before stock runs out.",
    ctaText: "Grab Deals",
    category: "Fashion",
    bgGradient: "bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-100",
    animationData: heroShoppingEcom,
  },
];

export default function HomeBannerCarousel({ onShopNow }) {
  const swiperRef = useRef(null);

  return (
    <div className="relative w-full overflow-hidden mt-0 group">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="home-banner [--swiper-pagination-color:#eab308] [--swiper-pagination-bullet-inactive-color:#6b7280] [--swiper-pagination-bullet-inactive-opacity:0.4] [&_.swiper-pagination]:!bottom-4 [&_.swiper-pagination]:z-20"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative w-full h-[430px] sm:h-[360px] md:h-[410px] lg:h-[450px] ${slide.bgGradient} overflow-hidden`}
            >
              {/* Subtle ambient background accents */}
              <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/60 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-yellow-300/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-16 md:px-20 pt-4 pb-10 sm:py-0 sm:pb-4 flex flex-col-reverse sm:flex-row items-center justify-center sm:justify-between gap-3 sm:gap-6 lg:gap-12">
                {/* Text & CTA Column (full-width stacked on mobile, ~46% on tablet/desktop) */}
                <div className="w-full sm:w-[48%] lg:w-[44%] text-center sm:text-left shrink-0 flex flex-col items-center sm:items-start">
                  {slide.badge && (
                    <span
                      className={`inline-block backdrop-blur-sm border text-[11px] sm:text-xs font-semibold tracking-wide px-3 py-1 rounded-full mb-2 sm:mb-3 ${slide.badgeClass || ""}`}
                    >
                      {slide.badge}
                    </span>
                  )}

                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight tracking-tight">
                    {slide.title}
                  </h2>

                  <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-1.5 sm:mt-3 max-w-md line-clamp-2 sm:line-clamp-none">
                    {slide.subtitle}
                  </p>

                  <button
                    type="button"
                    onClick={() => onShopNow?.(slide.category)}
                    className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xs sm:text-sm font-semibold rounded-sm shadow-sm transition active:scale-95 cursor-pointer"
                  >
                    {slide.ctaText}
                    <ArrowRight size={16} />
                  </button>
                </div>

                {/* Lottie Hero Illustration (top on mobile, right column on tablet/desktop) */}
                <div className="w-full sm:w-auto sm:flex-1 sm:h-full flex items-center justify-center min-w-0">
                  <LottieAnimation
                    animationData={slide.animationData}
                    loop={true}
                    className="w-full max-w-[260px] sm:max-w-[320px] md:max-w-[440px] lg:max-w-[560px] xl:max-w-[620px] h-[165px] sm:h-[280px] md:h-[340px] lg:h-[400px] drop-shadow-md"
                    ariaLabel={slide.title}
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Seamless soft fade blending the hero into the white catalog surface */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/55 to-transparent z-10" />

      {/* Custom Frosted Glass Prev / Next Controls */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous slide"
        className="hidden sm:flex items-center justify-center absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-gray-200/80 shadow-md text-gray-800 opacity-80 group-hover:opacity-100 hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next slide"
        className="hidden sm:flex items-center justify-center absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-gray-200/80 shadow-md text-gray-800 opacity-80 group-hover:opacity-100 hover:scale-105 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
