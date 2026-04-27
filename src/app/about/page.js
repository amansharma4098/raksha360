import Link from "next/link";

export const metadata = {
  title: "About Us - Raksha 360 | India's Trusted Healthcare Platform",
  description:
    "Learn about Raksha 360's mission to make quality healthcare accessible and affordable across India.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Raksha 360</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Making quality healthcare accessible, affordable, and hassle-free for every Indian.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Raksha 360 was founded with a simple yet powerful vision: to transform the way
                Indians access surgical healthcare. We noticed that millions of people delay or
                avoid necessary surgeries due to lack of information, high costs, and a fragmented
                healthcare system.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our platform bridges the gap between patients and top-quality surgical care by
                providing end-to-end support — from diagnosis and insurance assistance to surgery
                coordination and post-operative care.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, Raksha 360 has helped over 50,000 patients across 40+ cities get the
                treatment they deserve, with the care and dignity they expect.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-2xl p-8 flex items-center justify-center min-h-[350px]">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-5xl text-white font-bold">R</span>
                </div>
                <p className="text-2xl font-bold text-teal-700">Raksha 360</p>
                <p className="text-teal-600">Your Health, Our Priority</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide world-class surgical care at affordable prices, ensuring every patient
                receives personalized attention, transparent pricing, and a seamless healthcare
                experience from consultation to recovery.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🔭</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India&apos;s most trusted healthcare ecosystem, where every citizen has
                access to quality surgical care without financial burden, long waiting times, or
                lack of information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "❤️",
                title: "Patient First",
                desc: "Every decision we make puts the patient's well-being and comfort first.",
              },
              {
                icon: "🤝",
                title: "Transparency",
                desc: "No hidden charges, clear communication, and honest medical advice.",
              },
              {
                icon: "⭐",
                title: "Excellence",
                desc: "We partner with only the best surgeons and accredited hospitals.",
              },
              {
                icon: "🛡️",
                title: "Trust & Safety",
                desc: "Strict quality protocols and patient safety standards at every step.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="text-center p-6 rounded-xl bg-gray-50 hover:bg-teal-50 transition-colors"
              >
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Take the First Step?</h2>
          <p className="text-cyan-100 text-lg mb-8">
            Book a free consultation with our expert medical team today.
          </p>
          <Link
            href="/book-consultation"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
