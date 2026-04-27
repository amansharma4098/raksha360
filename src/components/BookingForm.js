"use client";

import { useState } from "react";
import cities from "@/data/cities";
import services from "@/data/services";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  preferredDate: "",
  message: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  /* ---- helpers ---- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[+]?[\d\s\-()]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid phone number.";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!form.city) newErrors.city = "Please select a city.";
    if (!form.service) newErrors.service = "Please select a treatment/service.";
    if (!form.preferredDate) newErrors.preferredDate = "Please choose a date.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  /* ---- today's date string for min attribute ---- */
  const today = new Date().toISOString().split("T")[0];

  /* ---- shared input classes ---- */
  const baseInput =
    "w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#0e7490]/40 focus:border-[#0e7490]";
  const errorInput = "border-red-400 bg-red-50 focus:ring-red-300 focus:border-red-400";
  const validInput = "border-gray-300 hover:border-gray-400";

  const inputClass = (field) =>
    `${baseInput} ${errors[field] ? errorInput : validInput}`;

  /* ---- success state ---- */
  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-lg md:p-12">
        {/* check icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#0e7490]/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-[#0e7490]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Thank you, {form.fullName.split(" ")[0]}!
        </h3>
        <p className="mt-3 text-base text-gray-600 md:text-lg">
          Our team will contact you within <span className="font-semibold text-[#0e7490]">30 minutes</span>.
          We look forward to helping you on your healthcare journey.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
          className="mt-8 inline-block rounded-full border-2 border-[#0e7490] px-8 py-3 text-sm font-bold text-[#0e7490] transition-colors duration-200 hover:bg-[#0e7490] hover:text-white"
        >
          Book Another Consultation
        </button>
      </div>
    );
  }

  /* ---- form ---- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-8 md:p-10"
    >
      {/* heading */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Book a <span className="text-[#0e7490]">Free Consultation</span>
        </h2>
        <p className="mt-2 text-sm text-gray-500 md:text-base">
          Fill in your details and our medical coordinator will reach out to you shortly.
        </p>
      </div>

      {/* field grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-fullName" className="text-sm font-medium text-gray-700">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="bf-fullName"
            type="text"
            name="fullName"
            placeholder="e.g. Rahul Sharma"
            value={form.fullName}
            onChange={handleChange}
            className={inputClass("fullName")}
          />
          {errors.fullName && (
            <span className="text-xs text-red-500">{errors.fullName}</span>
          )}
        </div>

        {/* Phone Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-phone" className="text-sm font-medium text-gray-700">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="bf-phone"
            type="tel"
            name="phone"
            placeholder="e.g. +91 98765 43210"
            value={form.phone}
            onChange={handleChange}
            className={inputClass("phone")}
          />
          {errors.phone && (
            <span className="text-xs text-red-500">{errors.phone}</span>
          )}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-email" className="text-sm font-medium text-gray-700">
            Email <span className="text-text-gray-400 text-xs font-normal">(optional)</span>
          </label>
          <input
            id="bf-email"
            type="email"
            name="email"
            placeholder="e.g. rahul@email.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass("email")}
          />
          {errors.email && (
            <span className="text-xs text-red-500">{errors.email}</span>
          )}
        </div>

        {/* City */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-city" className="text-sm font-medium text-gray-700">
            City <span className="text-red-500">*</span>
          </label>
          <select
            id="bf-city"
            name="city"
            value={form.city}
            onChange={handleChange}
            className={`${inputClass("city")} ${!form.city ? "text-gray-400" : ""}`}
          >
            <option value="" disabled>
              Select your city
            </option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city && (
            <span className="text-xs text-red-500">{errors.city}</span>
          )}
        </div>

        {/* Treatment / Service */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-service" className="text-sm font-medium text-gray-700">
            Treatment / Service <span className="text-red-500">*</span>
          </label>
          <select
            id="bf-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputClass("service")} ${!form.service ? "text-gray-400" : ""}`}
          >
            <option value="" disabled>
              Select a treatment
            </option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name}
              </option>
            ))}
          </select>
          {errors.service && (
            <span className="text-xs text-red-500">{errors.service}</span>
          )}
        </div>

        {/* Preferred Date */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="bf-preferredDate" className="text-sm font-medium text-gray-700">
            Preferred Date <span className="text-red-500">*</span>
          </label>
          <input
            id="bf-preferredDate"
            type="date"
            name="preferredDate"
            min={today}
            value={form.preferredDate}
            onChange={handleChange}
            className={inputClass("preferredDate")}
          />
          {errors.preferredDate && (
            <span className="text-xs text-red-500">{errors.preferredDate}</span>
          )}
        </div>

        {/* Message / Notes — full width */}
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="bf-message" className="text-sm font-medium text-gray-700">
            Message / Notes <span className="text-gray-400 text-xs font-normal">(optional)</span>
          </label>
          <textarea
            id="bf-message"
            name="message"
            rows={4}
            placeholder="Tell us about your condition or any specific requirements..."
            value={form.message}
            onChange={handleChange}
            className={`${baseInput} ${validInput} resize-none`}
          />
        </div>
      </div>

      {/* submit button */}
      <button
        type="submit"
        className="mt-8 w-full rounded-full bg-gradient-to-r from-[#0e7490] to-[#0891b2] px-8 py-4 text-base font-bold text-white shadow-md transition-all duration-200 hover:from-[#0c6578] hover:to-[#0e7490] hover:shadow-lg active:scale-[0.98] md:text-lg"
      >
        Book Free Consultation
      </button>

      {/* trust text */}
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-[#0e7490]/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        Your information is 100% secure. We don&apos;t share your data.
      </p>
    </form>
  );
}
