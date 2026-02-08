import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import IMAGE_1 from "../assets/services-1.jpg";
import IMAGE_2 from "../assets/services-2.jpg";
import IMAGE_3 from "../assets/services-3.jpg";
import IMAGE_4 from "../assets/services-4.jpg";
import IMAGE_5 from "../assets/services-5.jpg";
import IMAGE_6 from "../assets/services-6.jpg";

const SERVICE_IMAGES = [IMAGE_1, IMAGE_2, IMAGE_3, IMAGE_4, IMAGE_5, IMAGE_6];

export function Services() {
  const services = [
    {
      id: "drywall-systems",
      title: "Drywall systems",
      description:
        "Professional drywall installation and finishing for interior spaces. We deliver high-quality partition and lining solutions tailored to your project requirements.",
      image: SERVICE_IMAGES[0],
    },
    {
      id: "partitioning",
      title: "Partitioning",
      description:
        "Internal partitioning solutions for offices, commercial and residential buildings. From demountable to fixed systems, we create flexible and durable space divisions.",
      image: SERVICE_IMAGES[1],
    },
    {
      id: "suspended-ceilings",
      title: "Suspended ceilings",
      description:
        "Suspended ceiling design, supply and installation. We provide acoustic, fire-rated and aesthetic solutions that integrate services and improve building performance.",
      image: SERVICE_IMAGES[2],
    },
    {
      id: "steel-framed-systems",
      title: "Steel framed systems (SFS)",
      description:
        "Steel framed systems for structural and non-structural applications. Expert design and erection of SFS for new build and refurbishment projects.",
      image: SERVICE_IMAGES[3],
    },
    {
      id: "facades",
      title: "Facades",
      description:
        "Facade design, supply and installation. Curtain walling, cladding and external envelope solutions for commercial and residential developments.",
      image: SERVICE_IMAGES[4],
    },
    {
      id: "specialist-fit-out",
      title: "Specialist fit-out items",
      description:
        "Bespoke fit-out and joinery for commercial and high-spec interiors. From reception areas to feature walls, we deliver tailored solutions to specification.",
      image: SERVICE_IMAGES[5],
    },
  ];

  return (
    <section className="relative w-full bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header – badge, headline, supporting text */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium tracking-wide text-primary bg-primary/10 border border-primary/20 mb-4">
            What we offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-gray-900 mb-4 max-w-2xl mx-auto">
            Our services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Drylining, partitioning, and fit-out solutions for commercial and residential projects.
          </p>
        </div>

        {/* Cards – light glass, accent bars, dark text */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-white/85 backdrop-blur-xl shadow-2xl border border-white/60 ring-1 ring-black/5 flex flex-col transition-all duration-300 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]"
              style={{ margin: 0, padding: 0 }}
            >
              {/* Accent bars – same as Hero card */}
              <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-primary rounded-l-3xl z-10" aria-hidden />
              <div className="absolute left-1 sm:left-1.5 top-0 bottom-0 w-1 sm:w-1.5 bg-secondary rounded-r-sm z-10" aria-hidden />

              {/* Image */}
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content – light bg + dark text like Hero card */}
              <div className="relative pl-6 sm:pl-8 pr-6 sm:pr-8 pt-5 pb-6 sm:pt-6 sm:pb-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight tracking-tight text-gray-900">
                    {service.title}
                  </h3>
                  <Link
                    to={`/services#${service.id}`}
                    className="shrink-0 w-11 h-11 rounded-xl bg-primary hover:bg-primary-50 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white"
                  >
                    <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
                  </Link>
                </div>
                <p className="text-base text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
