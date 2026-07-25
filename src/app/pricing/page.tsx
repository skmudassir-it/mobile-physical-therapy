import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faCalendarCheck,
  faPhone,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { PRICING_PLANS, FAQS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing — FlexCare Mobile PT",
  description:
    "Transparent pricing for mobile physical therapy. View our rates for initial evaluations, follow-up sessions, and wellness visits. We accept most major insurance plans.",
};

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Transparent Pricing
          </h1>
          <div className="gradient-divider mx-auto mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quality care shouldn&apos;t come with hidden costs. We offer
            straightforward pricing and accept most major insurance plans.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`glass-card p-8 flex flex-col relative ${
                  plan.popular
                    ? "ring-2 ring-teal-500 shadow-lg shadow-teal-500/10"
                    : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-teal-600 text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-5">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground ml-1">
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                      />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-2.5 px-4 rounded-lg font-medium text-sm transition-colors ${
                    plan.popular
                      ? "bg-teal-600 text-white hover:bg-teal-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Insurance Note */}
          <div className="mt-12 max-w-2xl mx-auto text-center p-6 rounded-xl bg-teal-50/50">
            <p className="text-sm text-gray-700">
              <strong className="text-teal-700">We accept most major insurance plans</strong>{" "}
              including Medicare, Blue Cross Blue Shield, Aetna, Cigna, and
              United Healthcare. Our team will verify your benefits before your
              first visit. Self-pay discounts and flexible payment plans are
              also available.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="gradient-divider mx-auto" />
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group glass-card overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="text-sm font-medium text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="h-3.5 w-3.5 text-muted-foreground shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-amber-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Have Questions About Pricing or Insurance?
          </h2>
          <p className="text-muted-foreground mb-8">
            We&apos;re happy to help you understand your coverage and find a
            plan that works for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
            >
              <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4" />
              Book a Visit
            </Link>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
