import { ArrowRight } from "lucide-react";
import ABOUT_IMAGE from "../assets/about-img.png";

export function About() {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header – consistent with Projects & Services */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium tracking-wide text-primary bg-primary/10 border border-primary/20 mb-4">
            About us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-gray-900 mb-4 max-w-2xl mx-auto">
            Commercial Drylining Specialists
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            A specialist commercial drylining contractor delivering high-performance interior and external systems for large-scale developments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="space-y-4 mb-8">
              <p className="text-gray-600 text-lg leading-relaxed">
                Berra is a specialist commercial drylining contractor delivering
                high-performance interior and external systems for large-scale
                developments across the commercial sector.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We work exclusively on commercial projects, partnering with main
                contractors and developers to provide structured, compliant, and
                programme-driven solutions. From office blocks and retail units
                to mixed-use and large infrastructure schemes, we understand the
                demands of commercial construction — tight deadlines, strict
                specifications, and zero margin for error.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                At Berra, we focus on quality workmanship, safety, and
                delivering on programme. Our experienced teams operate with
                professionalism on every site, ensuring projects are completed
                efficiently, safely, and to the highest industry standards.
              </p>
            </div>
            <button className="group flex items-center gap-2 bg-primary hover:bg-primary-50 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg">
              Learn More
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={ABOUT_IMAGE}
                alt="Commercial drylining and interior systems"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
