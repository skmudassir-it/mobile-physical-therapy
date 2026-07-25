import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouseChimneyMedical,
  faArrowLeft,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { SITE_CONFIG } from "@/lib/data";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-amber-50">
      <div className="text-center px-4 py-16 max-w-lg mx-auto">
        {/* Icon */}
        <div className="w-20 h-20 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-8">
          <FontAwesomeIcon
            icon={faHouseChimneyMedical}
            className="h-10 w-10 text-teal-400"
          />
        </div>

        {/* 404 */}
        <h1 className="text-8xl font-bold text-gray-200 mb-4">404</h1>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Page Not Found
        </h2>

        <p className="text-muted-foreground mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          It might have been a wrong turn — but your recovery journey
          doesn&apos;t have to wait.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />
            Back Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FontAwesomeIcon icon={faPhone} className="h-4 w-4" />
            Contact Us
          </Link>
        </div>

        <p className="text-xs text-muted-foreground mt-10">
          Need immediate help? Call{" "}
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="text-teal-600 font-medium hover:underline"
          >
            {SITE_CONFIG.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
