"use client";

import { useState } from "react";
import testimonials from "@/data/testimonials";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? "text-amber-400" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="relative flex flex-col rounded-2xl bg-white p-6 shadow-md transition-shadow duration-300 hover:shadow-lg sm:p-8">
      {/* Quote icon */}
      <svg
        className="absolute top-5 right-5 h-10 w-10 text-teal-100"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M11.3 2.7c-4.4 2-7.3 6-7.3 10.5 0 3.7 2.6 6.8 6 6.8 2.2 0 4-1.8 4-4s-1.8-4-4-4c-.7 0-1.4.2-2 .5.3-2.8 2.3-5.5 5-7.1L11.3 2.7zM22.3 2.7c-4.4 2-7.3 6-7.3 10.5 0 3.7 2.6 6.8 6 6.8 2.2 0 4-1.8 4-4s-1.8-4-4-4c-.7 0-1.4.2-2 .5.3-2.8 2.3-5.5 5-7.1L22.3 2.7z" />
      </svg>

      {/* Rating */}
      <StarRating rating={testimonial.rating} />

      {/* Review text */}
      <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600 italic">
        &ldquo;{testimonial.review}&rdquo;
      </p>

      {/* Divider */}
      <div className="my-4 h-px w-full bg-gray-100" />

      {/* Patient info */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {testimonial.name}
          </p>
          <p className="text-xs text-gray-500">{testimonial.city}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-medium text-teal-700">
            {testimonial.treatment}
          </p>
          <p className="text-xs text-gray-400">
            Dr. {testimonial.doctorName}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const cardsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  const currentTestimonials = testimonials.slice(
    page * cardsPerPage,
    page * cardsPerPage + cardsPerPage
  );

  function handlePrev() {
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  }

  function handleNext() {
    setPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  }

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold tracking-wider text-teal-600 uppercase">
            Testimonials
          </p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500">
            Real stories from patients who trusted Raksha 360 with their
            healthcare journey.
          </p>
        </div>

        {/* Desktop grid (3 cards) / Mobile single card */}
        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {currentTestimonials.map((t, idx) => (
            <TestimonialCard key={`${page}-${idx}`} testimonial={t} />
          ))}
        </div>

        {/* Mobile: show one card at a time */}
        <div className="md:hidden">
          {testimonials.length > 0 && (
            <TestimonialCard
              testimonial={testimonials[page % testimonials.length]}
            />
          )}
        </div>

        {/* Navigation arrows */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 transition-colors hover:border-teal-500 hover:text-teal-600"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Page dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  aria-label={`Go to page ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === page
                      ? "w-6 bg-teal-600"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 transition-colors hover:border-teal-500 hover:text-teal-600"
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
