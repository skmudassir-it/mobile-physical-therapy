import { notFound } from "next/navigation";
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
  faCheckCircle,
  faCalendarCheck,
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

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.title} — FlexCare Mobile PT`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const icon = getServiceIcon(service.icon);

  // Related services: same category, excluding current
  const relatedServices = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug
  ).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mb-6">
              <FontAwesomeIcon
                icon={icon}
                className="h-8 w-8 text-teal-600"
              />
            </div>
            <span className="inline-block text-xs font-medium text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full mb-4">
              {service.category}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {service.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {service.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Description + Features */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                About This Service
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            {/* Features sidebar */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  What&apos;s Included
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <FontAwesomeIcon
                        icon={faCheckCircle}
                        className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                      />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <Link href="/contact">
                    <span className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-teal-600 text-white font-medium text-sm rounded-lg hover:bg-teal-700 transition-colors text-center">
                      <FontAwesomeIcon
                        icon={faCalendarCheck}
                        className="h-4 w-4"
                      />
                      Book This Service
                    </span>
                  </Link>
                  <Link
                    href="/pricing"
                    className="block text-center text-sm text-teal-600 hover:text-teal-700 mt-3 font-medium"
                  >
                    View Pricing &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-gray-50/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-10">
              Related Services
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((related) => {
                const ri = getServiceIcon(related.icon);
                return (
                  <Link
                    key={related.slug}
                    href={`/services/${related.slug}`}
                    className="glass-card p-6 group hover:no-underline"
                  >
                    <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                      <FontAwesomeIcon
                        icon={ri}
                        className="h-5 w-5 text-teal-600"
                      />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 group-hover:text-teal-600 transition-colors mb-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {related.shortDescription}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-50 to-amber-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-8">
            Schedule your {service.title.toLowerCase()} evaluation today and
            take the first step toward recovery.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            <FontAwesomeIcon icon={faCalendarCheck} className="h-4 w-4" />
            Schedule Your Evaluation
          </Link>
        </div>
      </section>
    </>
  );
}
