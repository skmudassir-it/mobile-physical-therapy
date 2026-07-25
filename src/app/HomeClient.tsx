"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouseChimneyMedical,
  faUserDoctor,
  faTruckMedical,
  faPhone,
  faCalendarCheck,
  faBone,
  faPersonRunning,
  faHospital,
  faPersonCane,
  faBrain,
  faHandHoldingHeart,
  faHeadSideVirus,
  faDesktop,
  faStar,
  faQuoteLeft,
  faArrowRight,
  faUserCheck,
  faHeartPulse,
} from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { SERVICES, TESTIMONIALS, SITE_CONFIG } from "@/lib/data";

const FEATURED_SERVICE_SLUGS = [
  "orthopedic-rehabilitation",
  "sports-injury-rehab",
  "geriatric-physical-therapy",
  "neurological-rehabilitation",
];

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

const WHY_US = [
  {
    icon: faTruckMedical,
    title: "Mobile Convenience",
    description:
      "We come to you — your home, workplace, or care facility. No commuting, no parking, no waiting rooms. Just expert care on your schedule.",
  },
  {
    icon: faUserDoctor,
    title: "Licensed Therapists",
    description:
      "Every session is one-on-one with a licensed Doctor of Physical Therapy who has advanced training in their specialty area.",
  },
  {
    icon: faUserCheck,
    title: "Personalized Care",
    description:
      "Your treatment plan is built around your specific goals, condition, and environment — not a one-size-fits-all protocol.",
  },
];

const STATS = [
  { value: "5,000+", label: "Patients Served" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24hr", label: "Average Scheduling" },
];

function TestimonialCard({
  name,
  role,
  quote,
}: {
  name: string;
  role: string;
  quote: string;
}) {
  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <FontAwesomeIcon
        icon={faQuoteLeft}
        className="h-5 w-5 text-teal-200 mb-3"
      />
      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
        {quote}
      </p>
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <FontAwesomeIcon
            key={i}
            icon={faStar}
            className="h-3.5 w-3.5 text-amber-400"
          />
        ))}
      </div>
      <p className="text-sm font-semibold text-gray-900">{name}</p>
      <p className="text-xs text-muted-foreground">{role}</p>
    </div>
  );
}

export default function HomeClient() {
  const featuredServices = SERVICES.filter((s) =>
    FEATURED_SERVICE_SLUGS.includes(s.slug)
  );

  const autoplayPlugin = Autoplay({ delay: 5000, stopOnInteraction: true });

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100/70 text-teal-700 text-sm font-medium mb-6">
                <FontAwesomeIcon icon={faHouseChimneyMedical} className="h-3.5 w-3.5" />
                Mobile Physical Therapy
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
                Physical Therapy{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-amber-500">
                  That Comes to You
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Skip the commute and the waiting room. FlexCare brings licensed
                physical therapists to your home, workplace, or care facility —
                so you can focus on what matters: getting better.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact">
                  <Button size="lg" className="gap-2 text-base">
                    <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4" />
                    Book a Visit
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="gap-2 text-base">
                    Our Services
                    <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="glass-card p-8 w-72 text-center">
                  <FontAwesomeIcon
                    icon={faHeartPulse}
                    className="h-10 w-10 text-teal-500 mx-auto mb-4"
                  />
                  <p className="text-4xl font-bold text-gray-900 mb-1">
                    {STATS[2].value}
                  </p>
                  <p className="text-sm text-gray-500">{STATS[2].label}</p>
                  <div className="gradient-divider mt-4 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="border-t border-teal-100/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <div className="gradient-divider mx-auto mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From orthopedic rehab to neurological care, we bring a full range
              of physical therapy services right to your doorstep.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => {
              const icon = getServiceIcon(service.icon);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="glass-card p-6 flex flex-col group hover:no-underline"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                    <FontAwesomeIcon
                      icon={icon}
                      className="h-6 w-6 text-teal-600"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 mt-4 group-hover:gap-2 transition-all">
                    Read More
                    <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" size="lg" className="gap-2">
                View All Services
                <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose FlexCare?
            </h2>
            <div className="gradient-divider mx-auto mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We&apos;re redefining what physical therapy can be — bringing
              expert care directly to you with a focus on convenience, quality,
              and results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {WHY_US.map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-5">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className="h-7 w-7 text-teal-600"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
            <div className="gradient-divider mx-auto mb-4" />
          </div>

          <Carousel
            opts={{ loop: true, align: "start" }}
            plugins={[autoplayPlugin]}
            className="max-w-4xl mx-auto"
          >
            <CarouselContent>
              {TESTIMONIALS.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <TestimonialCard
                    name={t.name}
                    role={t.role}
                    quote={t.quote}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-teal-50 to-amber-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 sm:p-14 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Your Recovery?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Schedule your initial evaluation today and take the first step
              toward better mobility, less pain, and greater independence —
              all from the comfort of home.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2 text-base">
                  <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4" />
                  Book a Visit
                </Button>
              </Link>
              <a href={`tel:${SITE_CONFIG.phone}`}>
                <Button variant="outline" size="lg" className="gap-2 text-base">
                  <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
                  {SITE_CONFIG.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
