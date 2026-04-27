"use client";

import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[600px] overflow-hidden bg-gradient-to-br from-[#0e7490] to-[#0a3d5c]">
      {/* Subtle background pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 1px, transparent 1px), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px, 90px 90px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white/90">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              Trusted by 50,000+ patients across India
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              India&apos;s Most Trusted{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-400">
                Healthcare
              </span>{" "}
              Platform
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
              Advanced surgical care with top doctors across 40+ cities. Free
              consultation, insurance assistance &amp; complete post-surgery
              care.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#book-consultation"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:from-orange-600 hover:to-orange-700 hover:shadow-orange-500/50 hover:-translate-y-0.5 active:translate-y-0"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Book Free Consultation
              </a>
              <a
                href="tel:+918888888888"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/70 hover:-translate-y-0.5 active:translate-y-0"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Call Now: +91 88888-88888
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20">
                  <svg
                    className="h-5 w-5 text-orange-400"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">50,000+</p>
                  <p className="text-xs text-white/60">Happy Patients</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-400/20">
                  <svg
                    className="h-5 w-5 text-teal-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">200+</p>
                  <p className="text-xs text-white/60">Expert Doctors</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400/20">
                  <svg
                    className="h-5 w-5 text-blue-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">40+</p>
                  <p className="text-xs text-white/60">Cities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Medical Illustration Placeholder */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-6 rounded-full bg-white/5 blur-xl" />

              {/* Main circular container */}
              <div className="relative h-[420px] w-[420px] rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/15 backdrop-blur-sm flex items-center justify-center shadow-2xl">
                {/* Inner circle */}
                <div className="h-[320px] w-[320px] rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center">
                  {/* Medical Cross */}
                  <div className="relative">
                    <svg
                      className="h-32 w-32 text-white/80"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
                    </svg>
                    <p className="mt-4 text-center text-sm font-semibold text-white/60 tracking-widest uppercase">
                      Raksha 360
                    </p>
                    <p className="mt-1 text-center text-xs text-white/40">
                      Complete Healthcare
                    </p>
                  </div>
                </div>

                {/* Floating accent dots */}
                <div className="absolute top-8 right-12 h-4 w-4 rounded-full bg-orange-400/60 animate-pulse" />
                <div className="absolute bottom-16 left-8 h-3 w-3 rounded-full bg-teal-300/60 animate-pulse delay-700" />
                <div className="absolute top-1/2 right-4 h-2.5 w-2.5 rounded-full bg-blue-300/50 animate-pulse delay-1000" />

                {/* Orbiting elements */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  <span className="text-xs font-medium text-white/80">
                    24/7 Care
                  </span>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-orange-400" />
                  <span className="text-xs font-medium text-white/80">
                    Free Consult
                  </span>
                </div>
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  <span className="text-xs font-medium text-white/80">
                    Insurance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80V40C240 0 480 0 720 20C960 40 1200 60 1440 40V80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
