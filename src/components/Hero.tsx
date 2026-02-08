import { useRef, useState, useEffect } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import HERO_IMAGE from "../assets/hero-img.png";
import IMG_1 from "../assets/img-1.jpg";
import IMG_2 from "../assets/img-2.jpg";
import IMG_3 from "../assets/img-3.jpg";

const TRANSITION_MS = 420;

const HERO_CAROUSEL_ITEMS = [
  { src: IMG_1, alt: "Drylining installation in progress" },
  { src: IMG_2, alt: "Plasterboard partitioning work" },
  { src: IMG_3, alt: "Interior drylining finish" },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionToIndex, setTransitionToIndex] = useState<number | null>(
    null,
  );
  const [transitionDirection, setTransitionDirection] = useState<
    "next" | "prev" | null
  >(null);
  const [incomingAnimate, setIncomingAnimate] = useState(false);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const total = HERO_CAROUSEL_ITEMS.length;

  const getItemAtIndex = (idx: number) =>
    HERO_CAROUSEL_ITEMS[(idx + total) % total];

  // Trigger slide-in animation after incoming card is mounted
  useEffect(() => {
    if (!isTransitioning || transitionToIndex == null) return;
    const frame = requestAnimationFrame(() => setIncomingAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [isTransitioning, transitionToIndex]);

  const startTransition = (targetIndex: number, direction: "next" | "prev") => {
    if (isTransitioning || targetIndex === currentIndex) return;
    setIncomingAnimate(false);
    setTransitionToIndex(targetIndex);
    setTransitionDirection(direction);
    setIsTransitioning(true);
    if (transitionTimeoutRef.current)
      clearTimeout(transitionTimeoutRef.current);
    transitionTimeoutRef.current = setTimeout(() => {
      setCurrentIndex(targetIndex);
      setIsTransitioning(false);
      setTransitionToIndex(null);
      setTransitionDirection(null);
      transitionTimeoutRef.current = null;
    }, TRANSITION_MS);
  };

  const goToNext = () => {
    startTransition((currentIndex + 1) % total, "next");
  };

  const goToIndex = (idx: number) => {
    if (idx === currentIndex) return;
    startTransition(idx, idx > currentIndex ? "next" : "prev");
  };

  const renderCardMedia = (idx: number) => {
    const item = getItemAtIndex(idx);
    return (
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover rounded-2xl"
      />
    );
  };

  const displayIndex =
    isTransitioning && transitionToIndex != null
      ? transitionToIndex
      : currentIndex;

  return (
    <section className="relative w-full bg-gray-900 text-black min-h-screen flex items-center overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Drylining and interior construction"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient overlay – lighter on left for card, keeps right side visible */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Content Container */}
      <div className="relative w-full max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content – modern glass card with accent */}
          <div className="relative z-10 order-1 lg:order-1 text-center lg:text-left overflow-hidden rounded-3xl bg-white/85 backdrop-blur-xl shadow-2xl border border-white/60 ring-1 ring-black/5">
            {/* Accent bars */}
            <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-primary rounded-l-3xl" aria-hidden />
            <div className="absolute left-1 sm:left-1.5 top-0 bottom-0 w-1 sm:w-1.5 bg-secondary rounded-r-sm" aria-hidden />

            <div className="relative pl-6 sm:pl-8 pr-6 sm:pr-8 pt-8 sm:pt-10 pb-8 sm:pb-10 lg:pt-12 lg:pb-12 lg:px-12 space-y-6 sm:space-y-7">
              {/* Badge */}
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium tracking-wide text-primary bg-primary/10 border border-primary/20">
                Commercial &amp; Residential
              </span>

              {/* Headline – mixed case, strong hierarchy */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-gray-900 max-w-xl mx-auto lg:mx-0">
                Professional drylining &amp; partitioning
              </h1>

              {/* Body – single clear block with breathing room */}
              <div className="space-y-4 max-w-xl mx-auto lg:mx-0">
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  High-quality drylining, partitioning, and plasterboard installation for commercial and residential projects—stud walls, suspended ceilings, and full fit-outs to the highest standards.
                </p>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  Reliability, precision, and a commitment to finish on time and on budget so your project runs smoothly from start to handover.
                </p>
              </div>

              {/* CTA */}
              <div className="pt-2">
                <button
                  type="button"
                  className="group inline-flex items-center gap-2.5 bg-primary hover:bg-primary-50 text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white"
                >
                  Get in touch
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual - Video / Image Carousel (deck of cards) */}
          <div className="relative block z-10 order-2 lg:order-2 w-full">
            <div className="relative flex flex-col gap-3">
              <div className="relative flex items-center gap-3 w-full">
                {/* overflow-hidden clips back cards so only thin edges peek */}
                <div className="relative w-full lg:flex-1 lg:min-w-0 h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl">
                  {/* Deck layers: hidden during transition to avoid visible peek on left */}
                  {!isTransitioning &&
                    [
                      {
                        offset: 2,
                        translateX: "calc(100% - 16px)",
                        scale: 0.94,
                        z: 0,
                        origin: "left",
                      },
                      {
                        offset: 1,
                        translateX: "calc(100% - 28px)",
                        scale: 0.97,
                        z: 10,
                        origin: "left",
                      },
                      {
                        offset: -1,
                        translateX: "calc(-100% + 28px)",
                        scale: 0.97,
                        z: 10,
                        origin: "right",
                      },
                    ].map(({ offset, translateX, scale, z, origin }) => {
                      const idx = (currentIndex + offset + total) % total;
                      const item = getItemAtIndex(idx);
                      return (
                        <div
                          key={`${offset}-${idx}`}
                          className="absolute inset-0 rounded-2xl shadow-xl transition-all duration-300 ease-out"
                          style={{
                            left: 0,
                            width: "100%",
                            height: "100%",
                            zIndex: z,
                            transform: `scale(${scale}) translateX(${translateX})`,
                            transformOrigin: `${origin} center`,
                          }}
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            className="w-full h-full object-cover rounded-2xl"
                          />
                        </div>
                      );
                    })}
                  {/* Current card slot: sliding transition or single card */}
                  {isTransitioning &&
                  transitionToIndex != null &&
                  transitionDirection != null ? (
                    <>
                      {/* Outgoing: slides left (next) or right (prev) */}
                      <div
                        className="absolute inset-0 rounded-2xl shadow-2xl z-10 transition-[transform,opacity] duration-[420ms] ease-out opacity-90"
                        style={{
                          transform:
                            transitionDirection === "next"
                              ? "translateX(-100%)"
                              : "translateX(100%)",
                        }}
                      >
                        {renderCardMedia(currentIndex)}
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-900/30 rounded-2xl pointer-events-none" />
                      </div>
                      {/* Incoming: slides in from right (next) or left (prev) */}
                      <div
                        className="absolute inset-0 rounded-2xl shadow-2xl z-20 transition-[transform] duration-[420ms] ease-out"
                        style={{
                          transform: incomingAnimate
                            ? "translateX(0)"
                            : transitionDirection === "next"
                              ? "translateX(100%)"
                              : "translateX(-100%)",
                        }}
                      >
                        {renderCardMedia(transitionToIndex)}
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-900/30 rounded-2xl pointer-events-none" />
                      </div>
                    </>
                  ) : (
                    <div
                      key={currentIndex}
                      className="absolute inset-0 rounded-2xl shadow-2xl z-20"
                    >
                      {renderCardMedia(currentIndex)}
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent to-gray-900/30 rounded-2xl pointer-events-none" />
                    </div>
                  )}
                </div>
                {/* Next: on mobile overlay right-center over media; on lg sit beside media */}
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  disabled={isTransitioning}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-30 lg:static lg:right-auto lg:top-auto lg:translate-y-0 shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 hover:border-white/40 flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-gray-900 shadow-xl hover:shadow-[0_0_24px_rgba(255,255,255,0.15)] hover:scale-105 active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
                >
                  <ChevronRight
                    className="h-9 w-9 sm:h-11 sm:w-11 text-white drop-shadow-sm"
                    strokeWidth={2.5}
                  />
                </button>
              </div>
              {/* Carousel indicator: modern pill with dots + counter */}
              <div className="flex items-center justify-center mt-3 px-2">
                <div
                  className="inline-flex items-center gap-1.5 sm:gap-2 lg:gap-3 px-2 py-1.5 sm:px-3 sm:py-2 lg:px-4 lg:py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg max-w-full"
                  role="tablist"
                  aria-label="Carousel slides"
                >
                  <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2">
                    {HERO_CAROUSEL_ITEMS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-label={`Slide ${idx + 1}`}
                        aria-selected={idx === displayIndex}
                        disabled={isTransitioning}
                        onClick={() => goToIndex(idx)}
                        className={`relative rounded-full transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:pointer-events-none ${
                          idx === displayIndex
                            ? "w-5 h-1.5 sm:w-6 sm:h-2 lg:w-7 lg:h-2 bg-white shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                            : "w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/40 hover:bg-white/60 hover:scale-110"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-xs font-medium text-white/70 tabular-nums tracking-tight border-l border-white/20 pl-1.5 sm:pl-2 lg:pl-3 whitespace-nowrap">
                    {displayIndex + 1}
                    <span className="text-white/50">/{total}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
