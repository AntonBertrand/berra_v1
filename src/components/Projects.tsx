import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import IMAGE_1 from "../assets/img-1.jpg";
import IMAGE_2 from "../assets/img-2.jpg";
import IMAGE_3 from "../assets/img-3.jpg";

const PROJECTS = [
  {
    title: "Office Development",
    category: "Commercial",
    description: "Full drylining and partitioning package for a multi-storey office scheme.",
    image: IMAGE_1,
  },
  {
    title: "Mixed-Use Scheme",
    category: "Retail & Residential",
    description: "Interior systems and suspended ceilings across retail and residential units.",
    image: IMAGE_2,
  },
  {
    title: "Infrastructure Project",
    category: "Large-scale",
    description: "Steel framed systems and facades for a major infrastructure development.",
    image: IMAGE_3,
  },
];

export function Projects() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium tracking-wide text-primary bg-primary/10 border border-primary/20 mb-4">
            Past work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-gray-900 mb-4 max-w-2xl mx-auto">
            Our projects
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            A selection of commercial drylining and fit-out projects we have delivered.
          </p>
        </div>

        {/* Gallery – 3 project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-100 flex flex-col transition-all duration-300 hover:shadow-2xl"
            >
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 bg-primary hover:bg-primary-50 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
          >
            View All Projects
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
