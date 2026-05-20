import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/data";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Droplets,
  MessageSquare,
  PaintBucket,
  Palette,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// Map icon name strings to Lucide components
const iconMap: Record<string, React.ElementType> = {
  Palette,
  PaintBucket,
  Smartphone,
  Droplets,
};

// Extended service data with process steps and recommended products
const serviceDetails: Record<
  string,
  {
    emoji: string;
    tagline: string;
    benefits: string[];
    process: { step: string; title: string; desc: string }[];
    products: string[];
  }
> = {
  s1: {
    emoji: "🎨",
    tagline: "Find your perfect colour match with expert guidance",
    benefits: [
      "Personalised consultation with certified colour experts",
      "Digital room visualisation before committing to a shade",
      "Access to 1900+ curated Nerolac shades",
      "Product pairing recommendations for every finish",
      "Follow-up support after colour selection",
    ],
    process: [
      {
        step: "01",
        title: "Schedule a Session",
        desc: "Book your free colour consultation online or at your nearest Nerolac store.",
      },
      {
        step: "02",
        title: "Share Your Vision",
        desc: "Bring inspiration photos or describe your desired mood and our advisor takes notes.",
      },
      {
        step: "03",
        title: "Digital Preview",
        desc: "See your shortlisted shades rendered on a photo of your actual room or wall.",
      },
      {
        step: "04",
        title: "Finalise & Order",
        desc: "Confirm your palette and we'll prepare your exact paint quantities for order.",
      },
    ],
    products: [
      "Nerolac Impressions HD",
      "Excel Mica Marble",
      "Suraksha Acrylic Exterior",
    ],
  },
  s2: {
    emoji: "🖌️",
    tagline: "End-to-end painting by certified professionals",
    benefits: [
      "Fully trained and background-verified painters",
      "Comprehensive surface prep — filling, sanding, priming",
      "Workmanship warranty up to 3 years",
      "Daily progress updates and post-job site cleanup",
      "Dedicated project manager for every job",
    ],
    process: [
      {
        step: "01",
        title: "Free Site Assessment",
        desc: "Our technician visits to measure surfaces and identify prep requirements.",
      },
      {
        step: "02",
        title: "Detailed Quote",
        desc: "Receive a transparent, itemised quote within 24 hours with zero hidden charges.",
      },
      {
        step: "03",
        title: "Surface Preparation",
        desc: "Walls are cleaned, cracks filled, and primer applied for a lasting bond.",
      },
      {
        step: "04",
        title: "Expert Painting",
        desc: "Certified painters apply coats with precision tools for a flawless finish.",
      },
      {
        step: "05",
        title: "Quality Check & Handover",
        desc: "Final inspection with you before sign-off and warranty documentation issued.",
      },
    ],
    products: [
      "Nerolac Impressions Ultra HD",
      "Nerolac Excel Total",
      "Nerolac Primer Sealer",
    ],
  },
  s3: {
    emoji: "📱",
    tagline: "Visualise colours on your real walls before you paint",
    benefits: [
      "Proprietary AR technology for real-time colour preview",
      "Works on any smartphone — no app required",
      "1900+ shades available in the virtual library",
      "Save and share previews with family members",
      "Seamlessly transitions to purchase with one tap",
    ],
    process: [
      {
        step: "01",
        title: "Open Colour on Wall",
        desc: "Visit our website or launch the Nerolac app on any modern smartphone.",
      },
      {
        step: "02",
        title: "Point at Your Wall",
        desc: "The AR engine detects surfaces automatically and maps colour regions.",
      },
      {
        step: "03",
        title: "Browse & Apply Shades",
        desc: "Swipe through 1900+ shades and instantly see each one on your wall.",
      },
      {
        step: "04",
        title: "Save & Share",
        desc: "Capture a screenshot, share with your designer, and proceed to purchase.",
      },
    ],
    products: [
      "Nerolac Impressions HD",
      "Excel Mica Marble",
      "Nerolac Metallic Finishes",
    ],
  },
  s4: {
    emoji: "💧",
    tagline: "Permanent water protection for your entire property",
    benefits: [
      "Terrace and roof waterproofing with heat reflection",
      "Bathroom and wet area tanking solutions",
      "Underground basement and retaining wall protection",
      "Crack-bridging membrane technology",
      "Up to 10-year warranty on select systems",
    ],
    process: [
      {
        step: "01",
        title: "Leak & Seepage Audit",
        desc: "Our waterproofing specialist identifies all vulnerable zones and moisture ingress paths.",
      },
      {
        step: "02",
        title: "Surface Rectification",
        desc: "Existing damage is repaired, cracks sealed, and surfaces cleaned for optimal bonding.",
      },
      {
        step: "03",
        title: "Membrane Application",
        desc: "Certified system applied in specified layers for complete, seamless coverage.",
      },
      {
        step: "04",
        title: "Testing & Validation",
        desc: "Flood test or moisture meter verification to confirm zero seepage before sign-off.",
      },
    ],
    products: [
      "Nerolac Aquaproof",
      "Nerolac Damp Stop",
      "Excel Waterguard Coat",
    ],
  },
};

const trustIndicators = [
  {
    icon: Users,
    title: "Certified Painters",
    desc: "All our painters undergo rigorous Nerolac training and certification — so you get craftsmen who know our products inside out.",
    stat: "10,000+",
    statLabel: "trained professionals",
  },
  {
    icon: ShieldCheck,
    title: "Quality Guarantee",
    desc: "Every service job comes with a workmanship warranty. If you're not satisfied, we come back and make it right — at no extra cost.",
    stat: "3-Year",
    statLabel: "workmanship warranty",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We commit to agreed timelines and keep you updated every step of the way. Your project finishes when we promised.",
    stat: "98%",
    statLabel: "on-time completion rate",
  },
  {
    icon: MessageSquare,
    title: "Free Consultation",
    desc: "Start with a no-obligation consultation — colour advice, site assessment, or waterproofing audit. Expert guidance, completely free.",
    stat: "Free",
    statLabel: "initial consultation",
  },
];

function ServiceCard({
  svc,
  index,
}: {
  svc: (typeof services)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const IconComp = iconMap[svc.icon] ?? PaintBucket;
  const detail = serviceDetails[svc.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-card rounded-2xl border border-border/50 shadow-subtle hover:shadow-brand transition-smooth overflow-hidden"
      data-ocid={`services.card.${index + 1}`}
    >
      {/* Card Header */}
      <div className="p-8">
        <div className="flex items-start gap-5 mb-5">
          <div className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand">
            <IconComp className="h-7 w-7 text-white" />
          </div>
          <div className="min-w-0">
            <h2 className="text-2xl font-display font-bold text-foreground mb-1 leading-tight">
              {svc.title}
            </h2>
            <p className="text-sm text-primary font-body font-medium">
              {detail.tagline}
            </p>
          </div>
        </div>

        <p className="text-muted-foreground font-body mb-5 leading-relaxed">
          {svc.description}
        </p>

        {/* Key Benefits */}
        <ul className="space-y-2.5 mb-6">
          {svc.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 text-sm font-body text-foreground"
            >
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="rounded-full px-6 border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth font-body"
            onClick={() => setExpanded((p) => !p)}
            data-ocid={`services.expand_button.${index + 1}`}
          >
            {expanded ? "Hide Details" : "Learn More"}
            {expanded ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>
          <Button
            className="gradient-brand text-white rounded-full px-6 hover:opacity-90 transition-smooth font-body"
            asChild
            data-ocid={`services.cta_button.${index + 1}`}
          >
            <Link to="/contact">
              {svc.cta} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Expanded Detail Panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
            data-ocid={`services.detail_panel.${index + 1}`}
          >
            <div className="bg-muted/40 border-t border-border/50 p-8">
              {/* Large icon + full description */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl">{detail.emoji}</span>
                <div>
                  <h3 className="text-xl font-display font-bold text-foreground">
                    {svc.title} — In Detail
                  </h3>
                  <p className="text-muted-foreground font-body text-sm mt-1 leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              </div>

              {/* Detailed Benefits */}
              <div className="mb-6">
                <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  What's Included
                </p>
                <ul className="space-y-2">
                  {detail.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-sm font-body text-foreground"
                    >
                      <Star className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Process */}
              <div className="mb-6">
                <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  Our Process
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detail.process.map((p, pi) => (
                    <div
                      key={p.step}
                      className="flex gap-3 bg-card rounded-xl p-4 border border-border/40"
                      data-ocid={`services.detail_step.${index + 1}.${pi + 1}`}
                    >
                      <span className="text-2xl font-display font-bold text-primary/25 leading-none">
                        {p.step}
                      </span>
                      <div className="min-w-0">
                        <p className="font-body font-semibold text-foreground text-sm">
                          {p.title}
                        </p>
                        <p className="text-muted-foreground font-body text-xs leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Products */}
              <div>
                <p className="text-xs font-body font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  Recommended Products
                </p>
                <div className="flex flex-wrap gap-2">
                  {detail.products.map((prod) => (
                    <Badge
                      key={prod}
                      variant="secondary"
                      className="font-body text-xs px-3 py-1 rounded-full"
                    >
                      {prod}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Detail CTA */}
              <div className="mt-6 pt-5 border-t border-border/40">
                <Button
                  size="lg"
                  className="gradient-brand text-white rounded-full px-8 hover:opacity-90 transition-smooth font-body"
                  asChild
                  data-ocid={`services.detail_cta_button.${index + 1}`}
                >
                  <Link to="/contact">
                    Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-card border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/4 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="secondary"
              className="mb-5 px-4 py-1.5 rounded-full font-body text-primary font-semibold text-xs tracking-widest uppercase"
            >
              What We Offer
            </Badge>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-5 text-balance">
              Professional{" "}
              <span className="relative text-primary">Services</span>
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto leading-relaxed">
              From colour advisory to end-to-end painting and waterproofing —
              our certified painters and proven processes guarantee quality
              results, every time.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm font-body">
              {[
                { label: "Certified Painters", value: "10,000+" },
                { label: "Projects Completed", value: "2.5M+" },
                { label: "Cities Served", value: "250+" },
                { label: "Customer Satisfaction", value: "4.8 ★" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center"
                  data-ocid={`services.hero_stat.${stat.label.toLowerCase().replace(/\s/g, "_")}`}
                >
                  <p className="text-2xl font-display font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        className="py-20 bg-background"
        data-ocid="services.grid_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-display font-bold text-foreground mb-3">
              Our Service Offerings
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Click <em>"Learn More"</em> on any card to see the full process,
              benefits, and recommended products.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <ServiceCard key={svc.id} svc={svc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Nerolac */}
      <section className="py-20 bg-muted/30" data-ocid="services.trust_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="text-4xl font-display font-bold text-foreground mb-3">
              The Nerolac Promise
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              We stand behind every service with the trust built over 100 years
              of craftsmanship in India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustIndicators.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-7 border border-border/50 shadow-subtle hover:shadow-brand hover:-translate-y-1 transition-smooth text-center"
                data-ocid={`services.trust_card.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <p className="text-3xl font-display font-bold text-primary mb-0.5">
                  {item.stat}
                </p>
                <p className="text-xs text-muted-foreground font-body mb-3">
                  {item.statLabel}
                </p>
                <h3 className="text-base font-display font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 gradient-brand"
        data-ocid="services.cta_section"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-white/70 font-body text-sm font-semibold tracking-widest uppercase mb-4">
              Take the First Step
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-5 text-balance">
              Ready to Transform Your Space?
            </h2>
            <p className="text-white/80 font-body text-lg mb-10 max-w-xl mx-auto">
              Get a free, no-obligation quote from our certified professionals.
              We'll visit your site, assess your needs, and present a tailored
              plan within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-white text-primary rounded-full px-10 font-semibold hover:bg-white/90 transition-smooth font-body shadow-brand"
                asChild
                data-ocid="services.get_quote_button"
              >
                <Link to="/contact">
                  Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white bg-transparent hover:bg-white/10 rounded-full px-10 font-body transition-smooth"
                asChild
                data-ocid="services.call_us_button"
              >
                <a href="tel:+18002099009">📞 1800-209-9009 (Toll Free)</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
