const features = [
  {
    id: "expert-surgeons",
    icon: "\u{1F9D1}\u200D\u2695\uFE0F",
    title: "Expert Surgeons",
    description:
      "Access to 200+ highly qualified and experienced doctors across all major specialities.",
  },
  {
    id: "advanced-technology",
    icon: "\u{1F3E5}",
    title: "Advanced Technology",
    description:
      "State-of-the-art medical equipment and the latest surgical techniques for optimal outcomes.",
  },
  {
    id: "insurance-support",
    icon: "\u{1F6E1}\uFE0F",
    title: "Insurance Support",
    description:
      "Hassle-free insurance claim assistance with support for all major insurance providers.",
  },
  {
    id: "free-consultation",
    icon: "\u{1F4DE}",
    title: "Free Consultation",
    description:
      "Book your appointment at absolutely zero cost and get expert medical advice.",
  },
  {
    id: "post-surgery-care",
    icon: "\u2764\uFE0F",
    title: "Post-Surgery Care",
    description:
      "Dedicated care coordinator to guide you through your complete recovery journey.",
  },
  {
    id: "no-cost-emi",
    icon: "\u{1F4B3}",
    title: "No-Cost EMI",
    description:
      "Affordable treatment plans with flexible no-cost EMI options to ease your financial burden.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#f0fdfa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose Raksha 360?
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We are committed to providing world-class healthcare with
            compassion, transparency, and affordability at every step.
          </p>
          <div className="mt-4 w-20 h-1 bg-teal-500 mx-auto rounded-full" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-teal-50 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:border-teal-200 group"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-teal-50 text-3xl mb-5 group-hover:bg-teal-100 transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
