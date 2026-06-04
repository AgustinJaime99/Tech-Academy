import {
  CircuitBoard,
  Github,
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_LINKS, SITE } from "@/constants";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const SOCIALS = [
  { icon: Twitter, href: SITE.social.twitter, label: "Twitter" },
  { icon: Github, href: SITE.social.github, label: "GitHub" },
  { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
  { icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
];

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
                <CircuitBoard className="size-5" />
              </span>
              <span className="text-lg">TechAcademy</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">{t("about")}</p>
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-9 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              {t("quickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-primary"
                  >
                    {tNav(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              {t("contact")}
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" /> {SITE.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" /> {SITE.phone}
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="size-4 shrink-0" /> {SITE.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              {t("newsletter")}
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              {t("newsletterText")}
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 border-t pt-6 text-center text-sm text-muted-foreground">
          © {year} TechAcademy. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
