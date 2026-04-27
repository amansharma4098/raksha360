import Link from "next/link";
import services from "@/data/services";

export const metadata = {
  title: "Our Services - Raksha 360 | 50+ Surgical Treatments",
  description:
    "Explore 50+ surgical treatments at Raksha 360 including laparoscopy, proctology, gynecology, ENT, ophthalmology, urology, orthopedics & more.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Advanced surgical treatments across 10+ specialities with expert doctors and
            state-of-the-art technology.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{service.name}</h2>
                    <p className="text-gray-600 mt-1">{service.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Treatments Available
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.treatments.map((treatment) => (
                      <span
                        key={treatment}
                        className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {treatment}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/book-consultation"
                  className="inline-flex items-center text-teal-600 hover:text-teal-700 font-semibold"
                >
                  Book Consultation
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Not sure which treatment you need?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Talk to our medical coordinator for free. We&apos;ll help you understand your condition and
            recommend the best treatment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-consultation"
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors"
            >
              Book Free Consultation
            </Link>
            <a
              href="tel:+918888888888"
              className="border-2 border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold px-8 py-4 rounded-full text-lg transition-colors"
            >
              Call: +91 88888-88888
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
