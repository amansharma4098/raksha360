import BookingForm from "@/components/BookingForm";

export const metadata = {
  title: "Book Free Consultation - Raksha 360",
  description:
    "Book a free consultation with Raksha 360's expert doctors. Get personalized treatment advice and insurance assistance.",
};

export default function BookConsultationPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Free Consultation</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Fill in your details and our medical coordinator will call you within 30 minutes.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Details</h2>
                <BookingForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Why Book */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Why Book With Us?</h3>
                <ul className="space-y-3">
                  {[
                    "Free consultation with expert doctors",
                    "Insurance claim assistance (up to 100% coverage)",
                    "No-cost EMI options available",
                    "Dedicated care coordinator assigned",
                    "Free cab service on surgery day",
                    "Post-surgery follow-up care included",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Contact */}
              <div className="bg-teal-50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Prefer to Talk?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Call our medical coordinator directly for immediate assistance.
                </p>
                <a
                  href="tel:+918888888888"
                  className="flex items-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 88888-88888
                </a>
              </div>

              {/* Trust */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5C17.944 5.647 18 6.315 18 7c0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.685.056-1.353.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <h3 className="text-lg font-bold text-gray-900">100% Safe & Secure</h3>
                </div>
                <p className="text-gray-500 text-sm">
                  Your personal information is encrypted and never shared with third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
