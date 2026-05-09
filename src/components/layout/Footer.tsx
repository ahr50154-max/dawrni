"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Mail, Phone } from "lucide-react";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 5.82c-.74.33-1.54.55-2.38.65a4.08 4.08 0 0 0 1.82-2.28 8.18 8.18 0 0 1-2.62 1 4.1 4.1 0 0 0-7.1 2.8c0 .32.04.63.1.92A11.65 11.65 0 0 1 3.37 4.62a4.06 4.06 0 0 0-.56 2.06c0 1.42.73 2.68 1.83 3.41a4.03 4.03 0 0 1-1.86-.51v.05a4.11 4.11 0 0 0 3.29 4.03 4.35 4.35 0 0 1-1.85.07 4.12 4.12 0 0 0 3.84 2.85A8.24 8.24 0 0 1 2 18.28a11.62 11.62 0 0 0 6.29 1.84c7.54 0 11.66-6.25 11.66-11.66v-.53A8.31 8.31 0 0 0 22 5.82z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
];

export default function Footer({ locale = "de" }: { locale?: string }) {
  const t = useTranslations("footer");
  const tStatic = useTranslations("staticPages");
  const year = new Date().getFullYear();
  const isDe = locale === "de";
  const p = (path: string) => `/${locale}${path}`;

  const newsletterTitle = isDe ? "Unser Newsletter" : "Our Newsletter";
  const newsletterSub = isDe
    ? "Bleib auf dem Laufenden - abonniere unseren Newsletter."
    : "Get the latest Dawrni updates straight to your inbox.";
  const emailPlaceholder = isDe ? "Deine E-Mail-Adresse" : "Your email address";
  const address = isDe
    ? "Dawrni GmbH · Musterstraße 12 · 10115 Berlin, Deutschland"
    : "Dawrni GmbH · Musterstraße 12 · 10115 Berlin, Germany";

  const footerLinks = [
    {
      title: t("services.title"),
      links: [
        { href: p("/services"), label: t("services.browse") },
        { href: p("/companies"), label: t("services.companies") },
        { href: p("/categories"), label: t("services.categories") },
        { href: p("/dashboard/favorites"), label: isDe ? "Favoriten" : "Favorites" },
      ],
    },
    {
      title: t("company.title"),
      links: [
        { href: p("/company/auth/register"), label: t("company.forCompanies") },
        { href: p("/help"), label: t("company.help") },
        { href: p("/about"), label: t("company.about") },
        { href: p("/contact"), label: t("company.contact") },
        { href: p("/faq"), label: t("company.faq") },
      ],
    },
    {
      title: t("legal.title"),
      links: [
        { href: p("/privacy"), label: t("legal.privacy") },
        { href: p("/terms"), label: t("legal.terms") },
        { href: p("/cookies"), label: t("legal.cookies") },
      ],
    },
  ];

  return (
    <footer data-layout="footer" className="dawrni-footer">
      <div className="dawrni-footer__container">
        <div className="dawrni-footer__frame">
          <section className="dawrni-footer__newsletter" aria-labelledby="footer-newsletter-title">
            <div>
              <h2 id="footer-newsletter-title">{newsletterTitle}</h2>
              <p>{newsletterSub}</p>
            </div>
            <form action="#" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder={emailPlaceholder} />
              <button type="submit" aria-label={isDe ? "Newsletter abonnieren" : "Subscribe to newsletter"}>
                <ArrowRight size={30} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </form>
          </section>

          <div className="dawrni-footer__intro">
            <Link href={p("/")} className="dawrni-footer__brand">
              Dawrni
            </Link>
            <p className="dawrni-footer__address">{address}</p>

            <div className="dawrni-footer__contact">
              <a href={`mailto:${tStatic("contactEmailValue")}`}>
                <Mail size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>{tStatic("contactEmailValue")}</span>
              </a>
              <a href={`tel:${tStatic("contactPhoneValue").replace(/\s/g, "")}`}>
                <Phone size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>{tStatic("contactPhoneValue")}</span>
              </a>
            </div>

            <div className="dawrni-footer__social">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>

            <Image src="/assets/images/shape/shape_46.svg" alt="" width={68} height={65} className="dawrni-footer__star" />
          </div>

          <div className="dawrni-footer__links">
            {footerLinks.map((section) => (
              <nav key={section.title} aria-label={section.title}>
                <h3>{section.title}</h3>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <Image src="/assets/images/shape/shape_47.svg" alt="" width={188} height={290} className="dawrni-footer__shape" />
          </div>
        </div>

        <div className="dawrni-footer__bottom">
          <p>{t("copyright", { year })}</p>
          <nav aria-label={t("legal.title")}>
            <Link href={p("/privacy")}>{t("legal.privacy")}</Link>
            <Link href={p("/cookies")}>{t("legal.cookies")}</Link>
            <Link href={p("/contact")}>{t("company.contact")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
