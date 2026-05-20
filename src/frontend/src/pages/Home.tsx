import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { colorSwatches, productCategories, services } from "@/data";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Brush,
  Building2,
  Calendar,
  ChevronRight,
  Droplets,
  MapPin,
  Palette,
  Smartphone,
  Sparkles,
  Store,
  TreePine,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

const stats = [
  { value: "130+", label: "Years of Excellence", icon: Calendar },
  { value: "10,000+", label: "Colour Shades", icon: Palette },
  { value: "50,000+", label: "Dealer Network", icon: Store },
  { value: "5,000+", label: "Cities Covered", icon: MapPin },
];

const categoryIcons = [Palette, Building2, TreePine, Sparkles];

const serviceIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Palette,
  PaintBucket: Brush,
  Smartphone,
  Droplets,
};

const milestones = [
  { year: "1920", event: "Founded in Mumbai as part of Kansai Paint Co." },
  {
    year: "1976",
    event:
      "Introduced Impression Emulsion — India's first luxury interior paint",
  },
  {
    year: "2006",
    event: "Became part of Kansai Paint Co., Japan — global quality standards",
  },
  {
    year: "2023",
    event: "Launched Colour On Wall AR technology with 1900+ shade library",
  },
];

const featuredSwatchIds = [
  "c11",
  "c17",
  "c23",
  "c29",
  "c34",
  "c39",
  "c45",
  "c51",
  "c6",
  "c18",
  "c25",
  "c30",
];

export default function Home() {
  const productsRef = useRef<HTMLElement>(null);
  const featuredSwatches = colorSwatches.filter((s) =>
    featuredSwatchIds.includes(s.id),
  );

  return (
    <div className="flex flex-col">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section
        className="relative min-h-[95vh] flex items-center overflow-hidden"
        data-ocid="home.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/assets/generated/nerolac-hero.dim_1400x700.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-3xl"
          >
            <Badge className="mb-6 bg-primary/25 text-white border-primary/50 backdrop-blur-sm px-4 py-1.5 text-sm font-body">
              India's Most Trusted Paint Brand
            </Badge>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.05] mb-6">
              Color Your <span className="text-primary">World</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/80 font-body mb-10 leading-relaxed max-w-xl">
              Nerolac brings 130+ years of paint mastery to your walls —
              vibrant, durable, and breathtakingly beautiful.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="gradient-brand text-white font-semibold rounded-full px-8 py-6 text-base shadow-brand hover:opacity-90 transition-smooth"
                asChild
                data-ocid="home.explore_colors_button"
              >
                <Link to="/colors">
                  Explore Colors <Palette className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/60 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full px-8 py-6 text-base transition-smooth"
                asChild
                data-ocid="home.find_store_hero_button"
              >
                <Link to="/store-locator">
                  Find Store <MapPin className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.2 }}
        >
          <span className="text-xs font-body tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-white/40" />
        </motion.div>
      </section>

      {/* ── Stats Strip ─────────────────────────────────────── */}
      <section className="bg-primary" data-ocid="home.stats_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="py-10 px-6 flex flex-col items-center text-center border-r border-white/20 last:border-r-0 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r"
                data-ocid={`home.stat.${i + 1}`}
              >
                <stat.icon className="h-7 w-7 text-white/70 mb-3" />
                <div className="text-4xl font-display font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-white/75 text-sm font-body mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Product Categories ──────────────────────────────── */}
      <section
        ref={productsRef}
        className="py-24 bg-background"
        data-ocid="home.products_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-3">
              Our Collections
            </p>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground">
              Premium Paint Collections
            </h2>
            <p className="mt-4 text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              From interior elegance to weatherproof exteriors — every surface
              deserves the best.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.map((cat, i) => {
              const Icon = categoryIcons[i] ?? Palette;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="group bg-card rounded-2xl overflow-hidden shadow-subtle hover:shadow-brand transition-smooth cursor-pointer border border-border/50 hover:border-primary/30"
                  data-ocid={`home.product_card.${i + 1}`}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <Badge className="bg-black/50 text-white border-white/20 backdrop-blur-sm text-xs">
                        {cat.productCount} Products
                      </Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-display font-bold text-foreground mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-muted-foreground text-sm font-body line-clamp-2 mb-4">
                      {cat.description}
                    </p>
                    <div className="flex items-center gap-1.5 mb-5">
                      {cat.colors.slice(0, 5).map((c) => (
                        <span
                          key={c}
                          className="w-5 h-5 rounded-full border-2 border-card shadow-sm swatch-hover"
                          style={{ backgroundColor: c }}
                          title={c}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1 font-body">
                        +more
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white transition-smooth"
                      asChild
                    >
                      <Link
                        to="/colors"
                        data-ocid={`home.explore_category_button.${i + 1}`}
                      >
                        Explore <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Colour Palette Preview ──────────────────────────── */}
      <section className="py-24 bg-muted/30" data-ocid="home.colors_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6"
          >
            <div>
              <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-3">
                10,000+ Shades
              </p>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground">
                Colour Inspiration
              </h2>
              <p className="mt-3 text-muted-foreground font-body text-lg max-w-lg">
                A palette for every mood, every room, every vision.
              </p>
            </div>
            <Button
              variant="outline"
              className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white transition-smooth self-start sm:self-auto flex-shrink-0"
              asChild
              data-ocid="home.view_all_colors_button"
            >
              <Link to="/colors">
                View All Colors <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-4">
            {featuredSwatches.map((swatch, i) => (
              <motion.div
                key={swatch.id}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group cursor-pointer"
                data-ocid={`home.color_swatch.${i + 1}`}
              >
                <Link to="/colors">
                  <div
                    className="aspect-square rounded-2xl swatch-hover shadow-md border-2 border-card"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="mt-2.5 px-1">
                    <p className="text-sm font-body font-medium text-foreground truncate">
                      {swatch.name}
                    </p>
                    <p className="text-xs font-body text-muted-foreground">
                      {swatch.code}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Button
              size="lg"
              className="gradient-brand text-white rounded-full px-10 shadow-brand hover:opacity-90 transition-smooth"
              asChild
              data-ocid="home.colors_cta_button"
            >
              <Link to="/colors">
                Browse Full Palette <Palette className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────── */}
      <section
        className="py-24 bg-background"
        data-ocid="home.services_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-3">
              What We Offer
            </p>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground">
              Expert Services
            </h2>
            <p className="mt-4 text-muted-foreground font-body text-lg max-w-2xl mx-auto">
              End-to-end paint and coating solutions — from consultation to
              flawless finish.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((svc, i) => {
              const Icon = serviceIconMap[svc.icon] ?? Brush;
              return (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-8 shadow-subtle hover:shadow-brand transition-smooth group border border-border/50 hover:border-primary/20"
                  data-ocid={`home.service_card.${i + 1}`}
                >
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth shadow-brand">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-foreground mb-1">
                        {svc.title}
                      </h3>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2.5 mb-6 ml-1">
                    {svc.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm font-body text-foreground"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white transition-smooth"
                    asChild
                    data-ocid={`home.service_learn_more.${i + 1}`}
                  >
                    <Link to="/services">
                      Learn More <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── About / Brand Story ─────────────────────────────── */}
      <section className="py-24 bg-muted/30" data-ocid="home.about_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-4">
                Our Heritage
              </p>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
                Beautifying India
                <span className="block text-primary">Since 1920</span>
              </h2>
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-5">
                For over a century, Nerolac has been synonymous with colour,
                quality, and trust. Born in Mumbai and now part of Kansai Paint
                Co. Japan, we bring world-class paint technology to every Indian
                home.
              </p>
              <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
                From the iconic Impression range to cutting-edge waterproofing
                systems, we protect and beautify 50 million+ homes across India
                every year.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  {
                    icon: Award,
                    label: "ISO Certified",
                    sub: "Quality Assured",
                  },
                  {
                    icon: Wrench,
                    label: "Expert Applicators",
                    sub: "Trained & Certified",
                  },
                  {
                    icon: Palette,
                    label: "1900+ Shades",
                    sub: "AR Colour Preview",
                  },
                  { icon: MapPin, label: "Pan-India", sub: "5,000+ Cities" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50"
                  >
                    <div className="w-9 h-9 rounded-lg gradient-brand flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-display font-semibold text-foreground">
                        {label}
                      </p>
                      <p className="text-xs text-muted-foreground font-body">
                        {sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="relative">
                <div className="absolute -inset-4 gradient-brand rounded-3xl opacity-10 blur-2xl" />
                <div className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-subtle">
                  <h3 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" /> Our Journey
                  </h3>
                  <div className="space-y-6">
                    {milestones.map((m, i) => (
                      <motion.div
                        key={m.year}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-4"
                        data-ocid={`home.milestone.${i + 1}`}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand">
                            <span className="text-white text-xs font-bold">
                              {m.year.slice(2)}
                            </span>
                          </div>
                          {i < milestones.length - 1 && (
                            <div className="w-px flex-1 bg-border mt-2" />
                          )}
                        </div>
                        <div className="pb-4">
                          <span className="text-primary font-display font-bold text-sm">
                            {m.year}
                          </span>
                          <p className="text-foreground font-body text-sm mt-1 leading-relaxed">
                            {m.event}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────── */}
      <section className="py-24 gradient-brand" data-ocid="home.cta_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-1.5 text-sm">
              Professional Painters at Your Doorstep
            </Badge>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Ready to Transform
              <span className="block">Your Space?</span>
            </h2>
            <p className="text-white/80 font-body text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Book a free consultation with our expert painters and get a
              personalised colour plan for your home.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary font-semibold rounded-full px-10 py-6 text-base hover:bg-white/90 transition-smooth shadow-brand"
                asChild
                data-ocid="home.book_service_button"
              >
                <Link to="/services">
                  Book a Service <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/60 text-white bg-white/10 hover:bg-white/20 rounded-full px-10 py-6 text-base transition-smooth"
                asChild
                data-ocid="home.find_store_cta_button"
              >
                <Link to="/store-locator">
                  Find a Store <MapPin className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
