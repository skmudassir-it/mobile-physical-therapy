"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBone,
  faPersonRunning,
  faHospital,
  faPersonCane,
  faBrain,
  faHandHoldingHeart,
  faHeadSideVirus,
  faDesktop,
  faArrowRight,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { SERVICES } from "@/lib/data";

function getServiceIcon(iconName: string): typeof faBone {
  const icons: Record<string, typeof faBone> = {
    faBone,
    faPersonRunning,
    faHospital,
    faPersonCane,
    faBrain,
    faHandHoldingHeart,
    faHeadSideVirus,
    faDesktop,
  };
  return icons[iconName] || faBone;
}

const CATEGORIES = ["All", "Rehabilitation", "Specialty", "Wellness"];

export default function ServicesClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return SERVICES;
    return SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <div className="gradient-divider mx-auto mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive physical therapy services delivered to your home,
            workplace, or care facility. Every session is one-on-one with a
            licensed Doctor of Physical Therapy.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-teal-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div className="text-center py-20">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="h-10 w-10 text-gray-300 mx-auto mb-4"
              />
              <p className="text-muted-foreground">
                No services found in this category.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => {
                const icon = getServiceIcon(service.icon);
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="glass-card p-8 flex flex-col group hover:no-underline"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mb-5 group-hover:bg-teal-100 transition-colors">
                      <FontAwesomeIcon
                        icon={icon}
                        className="h-7 w-7 text-teal-600"
                      />
                    </div>
                    <span className="text-xs font-medium text-teal-600 uppercase tracking-wider mb-2">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                      {service.shortDescription}
                    </p>
                    <div className="flex items-center gap-1 text-sm font-medium text-teal-600 group-hover:gap-2 transition-all">
                      Learn More
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="h-3 w-3"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-amber-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team can help you determine the right treatment plan. Give us a
            call or book a consultation — we&apos;re happy to answer your
            questions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            Contact Us
            <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
