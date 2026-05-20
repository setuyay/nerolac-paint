import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

const navLinks = [
  { label: "Products", href: "/products", hasDropdown: false },
  { label: "Colours", href: "/colors", hasDropdown: false },
  { label: "Services", href: "/services", hasDropdown: false },
  { label: "Find Store", href: "/store-locator", hasDropdown: false },
  { label: "Contact", href: "/contact", hasDropdown: false },
];

const footerLinks = {
  Products: [
    { label: "Interior Emulsions", href: "/products?category=interior" },
    { label: "Exterior Finishes", href: "/products?category=exterior" },
    { label: "Wood Coatings", href: "/products?category=wood" },
    { label: "Specialty Effects", href: "/products?category=specialty" },
  ],
  Services: [
    { label: "Colour Advisor", href: "/services" },
    { label: "Painting Service", href: "/services" },
    { label: "Waterproofing", href: "/services" },
    { label: "Colour on Wall", href: "/services" },
  ],
  Company: [
    { label: "About Nerolac", href: "/" },
    { label: "Store Locator", href: "/store-locator" },
    { label: "Contact Us", href: "/contact" },
    { label: "Careers", href: "/" },
  ],
};

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: currentPath drives route change side-effect
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-smooth ${
          scrolled ? "bg-card/95 backdrop-blur-md shadow-subtle" : "bg-card"
        }`}
        data-ocid="layout.header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group"
              data-ocid="layout.logo_link"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 gradient-brand rounded-lg flex items-center justify-center shadow-brand">
                  <span className="text-white font-display font-black text-sm">
                    N
                  </span>
                </div>
                <span className="text-xl font-display font-black text-primary tracking-tight">
                  NEROLAC
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href + link.label}
                  to={link.href}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-body font-medium transition-smooth ${
                    currentPath === link.href
                      ? "text-primary bg-primary/8"
                      : "text-foreground hover:text-primary hover:bg-muted/60"
                  }`}
                  data-ocid={`layout.nav_link.${link.label.toLowerCase().replace(" ", "_")}`}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:18002099999"
                className="flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-primary transition-smooth"
                data-ocid="layout.phone_link"
              >
                <Phone className="h-4 w-4" />
                1800-209-9999
              </a>
              <Button
                className="gradient-brand text-white rounded-full px-5 py-2 text-sm font-body font-semibold hover:opacity-90 transition-smooth shadow-brand"
                asChild
                data-ocid="layout.get_inspired_button"
              >
                <Link to="/contact">Get Inspired</Link>
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-smooth"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              data-ocid="layout.mobile_menu_button"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden md:hidden bg-card border-t border-border"
              data-ocid="layout.mobile_drawer"
            >
              <nav className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href + link.label}
                    to={link.href}
                    className={`block px-4 py-3 rounded-xl text-base font-body font-medium transition-smooth ${
                      currentPath === link.href
                        ? "text-primary bg-primary/8"
                        : "text-foreground hover:text-primary hover:bg-muted"
                    }`}
                    data-ocid={`layout.mobile_nav_link.${link.label.toLowerCase().replace(" ", "_")}`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border mt-4">
                  <Button
                    className="w-full gradient-brand text-white rounded-full font-semibold hover:opacity-90 transition-smooth"
                    asChild
                    data-ocid="layout.mobile_get_inspired_button"
                  >
                    <Link to="/contact">Get Inspired</Link>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer
        className="bg-secondary text-secondary-foreground"
        data-ocid="layout.footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Footer */}
          <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-border/30">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link
                to="/"
                className="inline-flex items-center gap-2 mb-4"
                data-ocid="layout.footer_logo_link"
              >
                <div className="w-9 h-9 gradient-brand rounded-xl flex items-center justify-center shadow-brand">
                  <span className="text-white font-display font-black text-base">
                    N
                  </span>
                </div>
                <span className="text-2xl font-display font-black text-primary tracking-tight">
                  NEROLAC
                </span>
              </Link>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                Transforming spaces with premium paints and coatings since 1920.
                India's most trusted paint brand.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-smooth"
                  data-ocid="layout.footer_facebook_link"
                >
                  <SiFacebook className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-smooth"
                  data-ocid="layout.footer_instagram_link"
                >
                  <SiInstagram className="h-4 w-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-smooth"
                  data-ocid="layout.footer_youtube_link"
                >
                  <SiYoutube className="h-4 w-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter)"
                  className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-smooth"
                  data-ocid="layout.footer_x_link"
                >
                  <SiX className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([col, links]) => (
              <div key={col}>
                <h4 className="text-sm font-body font-bold text-foreground uppercase tracking-wider mb-4">
                  {col}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.href}
                        className="text-sm font-body text-muted-foreground hover:text-primary transition-smooth"
                        data-ocid={`layout.footer_link.${l.label.toLowerCase().replace(/ /g, "_")}`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Footer */}
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground font-body text-sm">
              &copy; {year} Kansai Nerolac Paints Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
              >
                Privacy Policy
              </Link>
              <Link
                to="/"
                className="text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
              >
                Terms of Use
              </Link>
              <a
                href={utmUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
              >
                Built with caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
