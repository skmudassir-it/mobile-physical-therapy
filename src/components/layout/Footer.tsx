import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouseChimneyMedical,
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/data";

const FOOTER_LINKS = {
  Services: [
    { href: "/services/orthopedic-rehabilitation", label: "Orthopedic Rehab" },
    { href: "/services/sports-injury-rehab", label: "Sports Injury Rehab" },
    { href: "/services/post-surgical-care", label: "Post-Surgical Care" },
    { href: "/services/geriatric-physical-therapy", label: "Geriatric Therapy" },
    { href: "/services/neurological-rehabilitation", label: "Neurological Rehab" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Success Stories" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FontAwesomeIcon
                icon={faHouseChimneyMedical}
                className="h-6 w-6 text-teal-400"
              />
              <span className="text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Bringing expert physical therapy directly to your home, workplace,
              or care facility — because healing happens best where you&apos;re most
              comfortable.
            </p>
            <div className="flex gap-3">
              <a
                href={SITE_CONFIG.social.facebook}
                aria-label="Facebook"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                <FontAwesomeIcon icon={faFacebook} className="h-5 w-5" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                aria-label="Instagram"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                <FontAwesomeIcon icon={faInstagram} className="h-5 w-5" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-teal-400 transition-colors"
              >
                <FontAwesomeIcon icon={faLinkedin} className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.Services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.Company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="h-4 w-4 text-teal-400 mt-0.5 shrink-0"
                />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-sm text-gray-400 hover:text-teal-400 transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="h-4 w-4 text-teal-400 mt-0.5 shrink-0"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-gray-400 hover:text-teal-400 transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="h-4 w-4 text-teal-400 mt-0.5 shrink-0"
                />
                <span className="text-sm text-gray-400">
                  {SITE_CONFIG.address}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FontAwesomeIcon
                  icon={faClock}
                  className="h-4 w-4 text-teal-400 mt-0.5 shrink-0"
                />
                <span className="text-sm text-gray-400">
                  Mon–Fri: 8AM–6PM
                  <br />
                  Sat: 9AM–1PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-gray-500">
            Licensed &amp; Insured Physical Therapy Services
          </p>
        </div>
      </div>
    </footer>
  );
}
