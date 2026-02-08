import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-tertiary py-16 lg:py-24">
      <div
        className="absolute right-24 sm:right-40 lg:right-56 top-0 bottom-0 w-16 sm:w-24 bg-secondary opacity-40 xl:opacity-100 origin-right skew-x-12"
        aria-hidden
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
            Ready for Your Next Project?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            From office fit-outs and retail refurbishments to new-build
            partitioning and suspended ceilings—get a no-obligation quote. We
            deliver on time, on spec, and on budget.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-50 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 text-lg"
          >
            Get a Quote
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
