export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-teal-600 via-teal-500 to-orange-500">
      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-white/5" />
        <div className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-white/5" />
        <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col items-center text-center lg:flex-row lg:justify-between lg:text-left">
          {/* Text content */}
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Book Your Free Consultation Today
            </h2>
            <p className="mt-3 text-base text-white/90 sm:text-lg">
              Talk to our expert medical coordinator and get personalized
              treatment advice
            </p>
          </div>

          {/* CTA actions */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:mt-0">
            {/* Phone number */}
            <a
              href="tel:+918888888888"
              className="flex items-center gap-2 text-lg font-semibold text-white transition-opacity hover:opacity-90"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              +91 88888 88888
            </a>

            {/* Book Now button */}
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-bold text-teal-700 shadow-lg transition-all duration-200 hover:scale-105 hover:bg-gray-50 hover:shadow-xl active:scale-100"
            >
              Book Now
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
