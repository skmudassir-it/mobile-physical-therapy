import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faEye,
  faHeart,
  faHandHoldingHeart,
  faShieldHalved,
  faUserCheck,
  faUserDoctor,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import { TEAM, SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — FlexCare Mobile PT",
  description:
    "Meet the team behind FlexCare Mobile PT. Learn about our mission to bring expert physical therapy directly to patients' homes, workplaces, and care facilities.",
};

const VALUES = [
  {
    icon: faHeart,
    title: "Compassion First",
    description:
      "We treat every patient like family. Your comfort, dignity, and well-being are at the center of every decision we make.",
  },
  {
    icon: faShieldHalved,
    title: "Clinical Excellence",
    description:
      "Our therapists pursue ongoing education and certification to bring you the most current, evidence-based care available.",
  },
  {
    icon: faUserCheck,
    title: "Personalized Approach",
    description:
      "No two patients are the same. We design every treatment plan around your unique goals, condition, and environment.",
  },
];

const STATS_ABOUT = [
  { value: "15+", label: "Years of Combined Experience" },
  { value: "5,000+", label: "Patients Served" },
  { value: "8", label: "Specialty Areas Covered" },
  { value: "24hr", label: "Average Time to First Visit" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About FlexCare
          </h1>
          <div className="gradient-divider mx-auto mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We started with a simple belief: everyone deserves access to
            high-quality physical therapy, regardless of their ability to
            travel.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="glass-card p-8">
              <FontAwesomeIcon
                icon={faBullseye}
                className="h-8 w-8 text-teal-500 mb-4"
              />
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional, accessible physical therapy that meets
                patients where they are — physically, emotionally, and
                geographically. We remove barriers to care by bringing licensed,
                compassionate therapists directly to homes, workplaces, and care
                facilities.
              </p>
            </div>
            <div className="glass-card p-8">
              <FontAwesomeIcon
                icon={faEye}
                className="h-8 w-8 text-teal-500 mb-4"
              />
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A world where mobile healthcare is the standard, not the
                exception — where every person has access to the rehabilitation
                services they need to live an active, independent, and
                pain-free life, regardless of mobility or transportation
                limitations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <div className="gradient-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-5">
                  <FontAwesomeIcon
                    icon={v.icon}
                    className="h-7 w-7 text-teal-600"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <div className="gradient-divider mx-auto mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our licensed therapists bring decades of combined experience
              across multiple specialties — all dedicated to helping you move
              better and live pain-free.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="glass-card p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-5 overflow-hidden">
                  <FontAwesomeIcon
                    icon={faUserDoctor}
                    className="h-10 w-10 text-teal-400"
                  />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-xs text-teal-600 font-medium mb-3">
                  {member.title}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS_ABOUT.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-teal-600">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Experience the FlexCare Difference
          </h2>
          <p className="text-muted-foreground mb-8">
            Ready to work with a team that puts your recovery first — and comes
            to you?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4" />
            Schedule Your First Visit
          </Link>
        </div>
      </section>
    </>
  );
}
