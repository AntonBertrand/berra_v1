import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import HERO_IMAGE from "../assets/hero-img.png";
import IMAGE_1 from "../assets/services-1.jpg";
import IMAGE_2 from "../assets/services-2.jpg";
import IMAGE_3 from "../assets/services-3.jpg";
import IMAGE_4 from "../assets/services-4.jpg";
import IMAGE_5 from "../assets/services-5.jpg";
import IMAGE_6 from "../assets/services-6.jpg";

const SERVICE_IMAGES = [IMAGE_1, IMAGE_2, IMAGE_3, IMAGE_4, IMAGE_5, IMAGE_6];

const EXPANDED_SERVICES = [
  {
    id: "drywall-systems",
    title: "Drywall systems",
    summary:
      "Professional drywall installation and finishing for interior spaces. We deliver high-quality partition and lining solutions tailored to your project requirements.",
    image: SERVICE_IMAGES[0],
    content: [
      "We design and install drywall (plasterboard) systems for partitions, wall linings and soffits across commercial and residential projects. Our teams work to your programme and specification, from single-layer systems to high-performance fire and acoustic assemblies.",
      "We offer a full range of board types—standard, moisture-resistant, fire-rated and acoustic—and finishes including jointing and skim, or paint-ready. Whether you need simple linings or complex multi-layer partitions, we provide a single point of responsibility for supply, installation and finishing.",
    ],
    points: [
      "Partition and lining systems to meet fire and acoustic requirements",
      "Multiple board types and finishes, including paint-ready",
      "Supply, installation and finishing from one team",
    ],
  },
  {
    id: "partitioning",
    title: "Partitioning",
    summary:
      "Internal partitioning solutions for offices, commercial and residential buildings. From demountable to fixed systems, we create flexible and durable space divisions.",
    image: SERVICE_IMAGES[1],
    content: [
      "Our partitioning solutions cover both fixed and demountable systems so you can balance long-term layout with future flexibility. We work across offices, education, healthcare and residential schemes, delivering robust divisions that meet fire, acoustic and aesthetic requirements.",
      "Fixed partitions use metal stud and plasterboard or similar systems for permanent walls. Demountable options allow rooms to be reconfigured without major strip-out, ideal for churn and changing occupancy. We advise on the right system for your use case and manage installation through to handover.",
    ],
    points: [
      "Fixed and demountable systems to suit project needs",
      "Suitable for offices, education, healthcare and residential",
      "Fire and acoustic performance to specification",
    ],
  },
  {
    id: "suspended-ceilings",
    title: "Suspended ceilings",
    summary:
      "Suspended ceiling design, supply and installation. We provide acoustic, fire-rated and aesthetic solutions that integrate services and improve building performance.",
    image: SERVICE_IMAGES[2],
    content: [
      "We design, supply and install suspended ceiling systems that improve acoustics, fire performance and the appearance of interior spaces while providing a service zone for MEP. Our solutions range from standard tile and grid systems to bespoke layouts and feature ceilings.",
      "We specify and install systems that meet required acoustic classifications and fire ratings, and we coordinate with other trades so lighting, HVAC and sprinklers integrate cleanly. Whether you need a straightforward grid ceiling or a more complex design, we deliver a finished ceiling that meets your performance and aesthetic goals.",
    ],
    points: [
      "Acoustic and fire-rated solutions to project specification",
      "Coordination with MEP and integrated services",
      "Standard and bespoke layouts, including feature ceilings",
    ],
  },
  {
    id: "steel-framed-systems",
    title: "Steel framed systems (SFS)",
    summary:
      "Steel framed systems for structural and non-structural applications. Expert design and erection of SFS for new build and refurbishment projects.",
    image: SERVICE_IMAGES[3],
    content: [
      "We design and erect steel framed systems (SFS) for both structural and non-structural applications in new build and refurbishment projects. SFS provides a fast, accurate frame for internal and external walls, often used with cladding, curtain wall and drylining packages.",
      "Our involvement can include design coordination, supply and erection, working alongside main contractors and MEP teams. We focus on programme, tolerance and interface details so the frame integrates correctly with follow-on trades. SFS is well suited to multi-storey commercial and residential buildings where speed and consistency are important.",
    ],
    points: [
      "Structural and non-structural SFS design and erection",
      "New build and refurbishment experience",
      "Design coordination and interface with cladding and MEP",
    ],
  },
  {
    id: "facades",
    title: "Facades",
    summary:
      "Facade design, supply and installation. Curtain walling, cladding and external envelope solutions for commercial and residential developments.",
    image: SERVICE_IMAGES[4],
    content: [
      "We deliver facade solutions including curtain walling, cladding and external envelope systems for commercial and residential developments. Our scope covers design support, supply and installation so the building’s weather performance, thermal behaviour and appearance meet the project brief.",
      "We work with unitised and stick curtain wall, rainscreen cladding and other envelope systems, and we coordinate with structural and MEP interfaces. Whether the facade is predominantly glazed or clad, we aim for a robust, buildable solution that meets design intent and regulatory requirements.",
    ],
    points: [
      "Curtain walling, cladding and external envelope systems",
      "Design support, supply and installation",
      "Thermal and weather performance to specification",
    ],
  },
  {
    id: "specialist-fit-out",
    title: "Specialist fit-out items",
    summary:
      "Bespoke fit-out and joinery for commercial and high-spec interiors. From reception areas to feature walls, we deliver tailored solutions to specification.",
    image: SERVICE_IMAGES[5],
    content: [
      "Our specialist fit-out and joinery service covers bespoke elements for commercial and high-spec interiors—reception desks, feature walls, panelling, bulkheads and other made-to-order items. We work from your design or specification to produce tailored solutions that align with the overall interior package.",
      "We manage design development, material selection, manufacture and installation, and we coordinate with base build and other fit-out trades. The result is a cohesive interior where specialist items are delivered to the right quality and programme.",
    ],
    points: [
      "Bespoke joinery and fit-out to design or specification",
      "Reception areas, feature walls, panelling and bulkheads",
      "Design, manufacture and installation coordinated with other trades",
    ],
  },
];

function DecoratedDivider() {
  return (
    <div className="relative w-full py-8 lg:py-10" aria-hidden>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gray-200 rounded-full" />
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          </span>
          <span className="h-px flex-1 bg-gray-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}

function ExpandedServiceSection({
  service,
  imageOnLeft,
}: {
  service: (typeof EXPANDED_SERVICES)[0];
  imageOnLeft: boolean;
}) {
  return (
    <section
      id={service.id}
      className="scroll-mt-24 relative w-full bg-white py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
            imageOnLeft ? "" : "lg:flex-row-reverse"
          }`}
        >
          <div className={imageOnLeft ? "lg:order-1" : "lg:order-2"}>
            <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-64 lg:h-80 object-cover"
              />
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary rounded-l-2xl" />
            </div>
          </div>
          <div className={imageOnLeft ? "lg:order-2" : "lg:order-1"}>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-wide text-primary bg-primary/10 border border-primary/20 mb-4">
              Service detail
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-gray-900 mb-4">
              {service.title}
            </h2>
            <p className="text-base text-gray-600 mb-4 leading-relaxed">
              {service.summary}
            </p>
            <div className="space-y-4 mb-6">
              {service.content.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base text-gray-700 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="space-y-2 mb-6">
              {service.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-base leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary hover:bg-primary-50 text-white font-semibold transition-all duration-300 hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const Services = () => {
  return (
    <div>
      <PageHero
        variant="light"
        title="Our services"
        description="Drylining, partitioning, and fit-out solutions for commercial and residential projects."
        imageUrl={HERO_IMAGE}
        imageAlt="Drylining and interior construction"
      />

      {/* Expanded service sections */}
      {EXPANDED_SERVICES.map((service, index) => (
        <div key={service.id}>
          <ExpandedServiceSection
            service={service}
            imageOnLeft={index % 2 === 0}
          />
          {index < EXPANDED_SERVICES.length - 1 && <DecoratedDivider />}
        </div>
      ))}
    </div>
  );
};

export default Services;
