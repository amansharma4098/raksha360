import DoctorCard from "@/components/DoctorCard";
import doctors from "@/data/doctors";
import Link from "next/link";

export const metadata = {
  title: "Our Doctors - Raksha 360 | 200+ Expert Surgeons",
  description:
    "Meet our team of 200+ highly qualified surgeons across multiple specialities. Book a free consultation today.",
};

export default function DoctorsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Doctors</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            200+ highly qualified surgeons with decades of experience across 10+ specialities.
          </p>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-teal-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <span className="text-2xl font-bold text-teal-700">200+</span>
              <p className="text-sm text-gray-600">Expert Doctors</p>
            </div>
            <div>
              <span className="text-2xl font-bold text-teal-700">15+</span>
              <p className="text-sm text-gray-600">Avg. Years Experience</p>
            </div>
            <div>
              <span className="text-2xl font-bold text-teal-700">50,000+</span>
              <p className="text-sm text-gray-600">Surgeries Performed</p>
            </div>
            <div>
              <span className="text-2xl font-bold text-teal-700">4.8/5</span>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing a Doctor?</h2>
          <p className="text-cyan-100 text-lg mb-8">
            Our medical coordinators can help match you with the right specialist for your condition.
          </p>
          <Link
            href="/book-consultation"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors"
          >
            Get Doctor Recommendation
          </Link>
        </div>
      </section>
    </>
  );
}
