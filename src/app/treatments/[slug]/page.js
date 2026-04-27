import Link from "next/link";
import services from "@/data/services";
import doctors from "@/data/doctors";
import DoctorCard from "@/components/DoctorCard";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.id === params.slug);
  if (!service) {
    return { title: "Treatment Not Found - Raksha 360" };
  }
  return {
    title: `${service.name} - Raksha 360 | Expert Treatment`,
    description: service.description,
  };
}

export default function TreatmentPage({ params }) {
  const service = services.find((s) => s.id === params.slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Treatment Not Found</h1>
          <Link href="/services" className="text-teal-600 hover:underline">
            View All Services
          </Link>
        </div>
      </div>
    );
  }

  const relatedDoctors = doctors.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-cyan-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-white">{service.name}</span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{service.icon}</span>
            <h1 className="text-4xl md:text-5xl font-bold">{service.name}</h1>
          </div>
          <p className="text-xl text-cyan-100 max-w-3xl">{service.description}</p>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Available Treatments</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.treatments.map((treatment) => (
              <div
                key={treatment}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{treatment}</h3>
                <Link
                  href="/book-consultation"
                  className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                >
                  Book Consultation →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Raksha 360 for this treatment */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Why Choose Raksha 360 for {service.name}?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Expert Surgeons",
                desc: `Our ${service.name.toLowerCase()} specialists have 15+ years of average experience.`,
                icon: "👨‍⚕️",
              },
              {
                title: "Advanced Technology",
                desc: "We use the latest medical equipment and minimally invasive techniques.",
                icon: "🔬",
              },
              {
                title: "Insurance Coverage",
                desc: "Get up to 100% insurance coverage. We handle the paperwork.",
                icon: "📋",
              },
              {
                title: "Quick Recovery",
                desc: "Minimally invasive procedures mean shorter hospital stays and faster healing.",
                icon: "⚡",
              },
              {
                title: "Post-Op Care",
                desc: "Dedicated care coordinator for follow-ups and recovery support.",
                icon: "🏥",
              },
              {
                title: "No-Cost EMI",
                desc: "Flexible payment options with 0% interest EMI available.",
                icon: "💳",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6">
                <span className="text-3xl mb-3 block">{item.icon}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Specialists</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Treated?
          </h2>
          <p className="text-cyan-100 text-lg mb-8">
            Book your free consultation today and take the first step towards better health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book-consultation"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors"
            >
              Book Free Consultation
            </Link>
            <a
              href="tel:+918888888888"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full text-lg transition-colors"
            >
              Call: +91 88888-88888
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
