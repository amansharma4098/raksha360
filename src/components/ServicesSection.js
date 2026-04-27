import Link from "next/link";
import services from "@/data/services";

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Specialities
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive healthcare services designed to provide you with the
            best treatment across a wide range of medical specialities.
          </p>
          <div className="mt-4 w-20 h-1 bg-teal-500 mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className="group block"
            >
              <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 text-center transition-all duration-300 hover:shadow-xl hover:scale-[1.03] hover:border-teal-100 h-full flex flex-col items-center">
                {/* Icon */}
                <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-teal-50 text-3xl md:text-4xl mb-4 group-hover:bg-teal-100 transition-colors duration-300">
                  {service.icon}
                </div>

                {/* Service Name */}
                <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">
                  {service.name}
                </h3>

                {/* Description */}
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed mb-4 flex-grow">
                  {service.description}
                </p>

                {/* Know More Link */}
                <span className="inline-flex items-center text-sm font-medium text-teal-600 group-hover:text-teal-700 transition-colors duration-300">
                  Know More
                  <svg
                    className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
