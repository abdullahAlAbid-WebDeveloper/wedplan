import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Sign Up", href: "/sign-up" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Pinterest", href: "https://www.pinterest.com" },
];

const Footer = () => {
  return (
    <footer className="mt-auto w-full border-t border-[#EADFD3] bg-[#F6EDE6]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Image
              src="/wedplan2.png"
              alt="WedPlan"
              width={170}
              height={48}
              className="h-11 w-auto object-contain"
            />
            <p className="max-w-xs text-sm leading-6 text-[#5C4F49]">
              WedPlan helps couples discover trusted wedding vendors and book
              the services that make their big day unforgettable.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#8B2E3F] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#5C4F49] transition-colors hover:text-[#8B2E3F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#8B2E3F] uppercase">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5C4F49]">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#8B2E3F]" />
                <span>support@wedplan.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#8B2E3F]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#8B2E3F]" />
                <span>123 Wedding Lane, Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#8B2E3F] uppercase">
              Follow Us
            </h3>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#5C4F49] transition-colors hover:text-[#8B2E3F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-[#EADFD3] pt-6">
          <p className="text-center text-sm text-[#7A6A62]">
            © {new Date().getFullYear()} WedPlan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
