import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { stores } from "@/data";
import type { Store } from "@/types";
import {
  ChevronRight,
  Clock,
  Mail,
  Map as MapIcon,
  MapPin,
  Navigation,
  Phone,
  Search,
  Star,
  Store as StoreIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

type StoreTypeFilter = "all" | "flagship" | "dealer" | "express";

const TYPE_LABELS: Record<Store["type"], string> = {
  flagship: "Colour World",
  dealer: "Authorised Dealer",
  express: "Express Store",
};

const TYPE_COLORS: Record<Store["type"], string> = {
  flagship: "bg-primary/10 text-primary border-primary/30",
  dealer: "bg-accent/10 text-accent-foreground border-accent/20",
  express: "bg-muted text-muted-foreground border-border",
};

function getDirectionsUrl(store: Store): string {
  const query = encodeURIComponent(
    `${store.name}, ${store.address}, ${store.city}, ${store.state} ${store.pinCode}`,
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function StoreCard({
  store,
  index,
  searchedPin,
}: { store: Store; index: number; searchedPin: string }) {
  const isPinMatch =
    searchedPin.length > 0 && store.pinCode.startsWith(searchedPin);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.06 }}
      data-ocid={`store.item.${index + 1}`}
      className="bg-card rounded-2xl border border-border shadow-subtle hover:shadow-brand/10 hover:border-primary/20 transition-smooth overflow-hidden group"
    >
      <div
        className={`h-1 w-full ${
          store.type === "flagship"
            ? "bg-primary"
            : store.type === "dealer"
              ? "bg-accent"
              : "bg-muted-foreground/30"
        }`}
      />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200 flex-1 min-w-0">
            {store.name}
          </h3>
          <Badge
            variant="outline"
            className={`shrink-0 text-xs font-medium ${TYPE_COLORS[store.type]}`}
          >
            {store.type === "flagship" && <Star className="w-3 h-3 mr-1" />}
            {TYPE_LABELS[store.type]}
          </Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary/60" />
            <span className="min-w-0">
              {store.address},&nbsp;
              <span className="font-medium text-foreground">{store.city}</span>
              ,&nbsp;{store.state}
              {" — "}
              <span className="font-mono text-xs">{store.pinCode}</span>
              {isPinMatch && (
                <span className="ml-2 inline-flex items-center gap-1 text-primary text-xs font-semibold">
                  <Navigation className="w-3 h-3" />
                  Nearby
                </span>
              )}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4 shrink-0 text-primary/60" />
            <a
              href={`tel:${store.phone.replace(/\s/g, "")}`}
              className="hover:text-primary transition-colors duration-200 font-medium"
            >
              {store.phone}
            </a>
          </div>
          {store.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4 shrink-0 text-primary/60" />
              <a
                href={`mailto:${store.email}`}
                className="hover:text-primary transition-colors duration-200 truncate"
              >
                {store.email}
              </a>
            </div>
          )}
          <div className="flex items-start gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 mt-0.5 shrink-0 text-primary/60" />
            <span>{store.hours}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <a
            href={getDirectionsUrl(store)}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`store.directions_button.${index + 1}`}
          >
            <Button
              variant="outline"
              size="sm"
              type="button"
              className="w-full gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </Button>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      data-ocid="store.empty_state"
      className="col-span-full flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <MapPin className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        No stores found
      </h3>
      <p className="text-muted-foreground max-w-sm">
        We couldn’t find a Nerolac store matching your search. Try searching for
        a nearby city like Mumbai, Delhi, or Bengaluru.
      </p>
    </motion.div>
  );
}

export default function StoreLocator() {
  const [cityQuery, setCityQuery] = useState("");
  const [pinQuery, setPinQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<StoreTypeFilter>("all");
  const [hasSearched, setHasSearched] = useState(false);
  const [activeCity, setActiveCity] = useState("");
  const [activePinCode, setActivePinCode] = useState("");
  const [activeType, setActiveType] = useState<StoreTypeFilter>("all");

  const handleSearch = () => {
    setActiveCity(cityQuery.trim());
    setActivePinCode(pinQuery.trim());
    setActiveType(typeFilter);
    setHasSearched(true);
  };

  const handleReset = () => {
    setCityQuery("");
    setPinQuery("");
    setTypeFilter("all");
    setActiveCity("");
    setActivePinCode("");
    setActiveType("all");
    setHasSearched(false);
  };

  const filteredStores = useMemo(() => {
    if (!hasSearched) return [];
    return stores.filter((s) => {
      const hasTextSearch = activeCity.length > 0 || activePinCode.length > 0;
      const cityMatch =
        !activeCity || s.city.toLowerCase().includes(activeCity.toLowerCase());
      const pinMatch = !activePinCode || s.pinCode.startsWith(activePinCode);
      const typeMatch = activeType === "all" || s.type === activeType;
      const textMatch = hasTextSearch ? cityMatch && pinMatch : true;
      return textMatch && typeMatch;
    });
  }, [hasSearched, activeCity, activePinCode, activeType]);

  const storesByCity = useMemo(() => {
    const groups: Record<string, Store[]> = {};
    for (const s of stores) {
      const key = `${s.city}, ${s.state}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(s);
    }
    return Object.entries(groups).sort((a, b) => b[1].length - a[1].length);
  }, []);

  const TYPES: { value: StoreTypeFilter; label: string }[] = [
    { value: "all", label: "All Stores" },
    { value: "flagship", label: "Colour World" },
    { value: "dealer", label: "Dealer" },
    { value: "express", label: "Express" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-block w-8 h-0.5 bg-primary" />
              <span className="text-primary font-body text-sm font-semibold uppercase tracking-widest">
                Store Locator
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
              Find a <span className="text-primary">Nerolac</span> Store Near
              You
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              With{" "}
              <span className="text-foreground font-semibold">
                50,000+ authorised dealers
              </span>{" "}
              across India, a Nerolac colour expert is always within reach. Find
              your nearest store, flagship colour world, or express outlet.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-background border-b border-border sticky top-16 z-10 shadow-subtle">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col lg:flex-row gap-3 items-start lg:items-end">
            <div className="flex-1 min-w-0 w-full lg:w-auto">
              <label
                className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5"
                htmlFor="city-search"
              >
                City Name
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="city-search"
                  data-ocid="store.search_input"
                  placeholder="e.g. Mumbai, Delhi, Bengaluru"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="flex items-center self-center lg:mb-0">
              <span className="text-muted-foreground text-sm font-medium px-2">
                or
              </span>
            </div>

            <div className="flex-1 min-w-0 w-full lg:w-auto">
              <label
                className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5"
                htmlFor="pin-search"
              >
                Postal Code
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="pin-search"
                  data-ocid="store.pin_input"
                  placeholder="6-digit PIN code"
                  value={pinQuery}
                  maxLength={6}
                  onChange={(e) =>
                    setPinQuery(e.target.value.replace(/\D/g, ""))
                  }
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <div className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Store Type
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {TYPES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    data-ocid={`store.type_filter.${t.value}`}
                    onClick={() => setTypeFilter(t.value)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-smooth whitespace-nowrap ${
                      typeFilter === t.value
                        ? "bg-primary text-primary-foreground border-primary shadow-brand"
                        : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <div
                className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 invisible"
                aria-hidden
              >
                Search
              </div>
              <Button
                type="button"
                data-ocid="store.search_button"
                onClick={handleSearch}
                className="w-full lg:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-6 gap-2"
              >
                <Search className="w-4 h-4" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="bg-background">
        <div className="container mx-auto px-4 py-10">
          {/* Search results */}
          {hasSearched && (
            <section className="mb-12" data-ocid="store.results_section">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {filteredStores.length > 0
                      ? `${filteredStores.length} Store${filteredStores.length !== 1 ? "s" : ""} Found`
                      : "No Stores Found"}
                  </h2>
                  {(activeCity || activePinCode) && (
                    <p className="text-muted-foreground text-sm mt-1">
                      Results for{" "}
                      {activeCity && (
                        <strong className="text-foreground">
                          {activeCity}
                        </strong>
                      )}
                      {activeCity && activePinCode && " & "}
                      {activePinCode && (
                        <strong className="text-foreground font-mono">
                          {activePinCode}
                        </strong>
                      )}
                      {activeType !== "all" && (
                        <>
                          {" "}
                          &mdash;{" "}
                          <em>{TYPE_LABELS[activeType as Store["type"]]}</em>
                        </>
                      )}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  data-ocid="store.reset_button"
                  onClick={handleReset}
                  className="text-sm text-primary hover:underline font-medium"
                >
                  Clear search
                </button>
              </div>

              <AnimatePresence mode="wait">
                {filteredStores.length === 0 ? (
                  <EmptyState key="empty" />
                ) : (
                  <motion.div
                    key="results"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                  >
                    {filteredStores.map((store, i) => (
                      <StoreCard
                        key={store.id}
                        store={store}
                        index={i}
                        searchedPin={activePinCode}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          )}

          {/* Featured Stores — shown when no active search */}
          {!hasSearched && (
            <>
              <section className="mb-12" data-ocid="store.featured_section">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-8"
                >
                  <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                    Our Store Network
                  </h2>
                  <p className="text-muted-foreground">
                    Explore Nerolac stores across {storesByCity.length} major
                    cities in India.
                  </p>
                </motion.div>

                <div className="space-y-8">
                  {storesByCity.map(([cityState, cityStores], groupIdx) => (
                    <motion.div
                      key={cityState}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: groupIdx * 0.07 }}
                      data-ocid={`store.city_group.${groupIdx + 1}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <StoreIcon className="w-4 h-4 text-primary" />
                        <h3 className="font-display font-bold text-lg text-foreground">
                          {cityState}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {cityStores.length} store
                          {cityStores.length !== 1 ? "s" : ""}
                        </Badge>
                        <div className="flex-1 h-px bg-border" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {cityStores.map((store, i) => (
                          <StoreCard
                            key={store.id}
                            store={store}
                            index={groupIdx * 10 + i}
                            searchedPin=""
                          />
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Map placeholder */}
              <section className="mb-12" data-ocid="store.map_section">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="rounded-2xl border-2 border-dashed border-border bg-muted/30 overflow-hidden"
                >
                  <div className="aspect-[3/1] min-h-[200px] flex flex-col items-center justify-center gap-4 p-10 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <MapIcon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-1.5">
                        Interactive Map Coming Soon
                      </h3>
                      <p className="text-muted-foreground text-sm max-w-sm">
                        We're building an interactive store locator map for an
                        even easier experience. Use the search above to find
                        your nearest Nerolac store.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="text-xs text-primary font-semibold uppercase tracking-wider">
                        In Development
                      </span>
                    </div>
                  </div>
                </motion.div>
              </section>

              {/* Stats banner */}
              <section className="mb-12" data-ocid="store.stats_section">
                <div className="rounded-2xl gradient-brand p-8 md:p-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                      { number: "50,000+", label: "Authorised Dealers" },
                      { number: "11", label: "Cities with Flagship Stores" },
                      { number: "28", label: "States Covered" },
                      { number: "1,200+", label: "Colour World Studios" },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                        className="text-center"
                      >
                        <div className="font-display text-3xl md:text-4xl font-bold mb-1.5 text-primary-foreground">
                          {stat.number}
                        </div>
                        <div className="text-primary-foreground/80 text-sm">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Help CTA */}
              <section
                data-ocid="store.cta_section"
                className="bg-muted/30 rounded-2xl border border-border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-1.5">
                    Can't find a store near you?
                  </h3>
                  <p className="text-muted-foreground">
                    Call our dealer helpline and we'll connect you with the
                    nearest Nerolac partner.
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <a href="tel:18001234567" data-ocid="store.helpline_button">
                    <Button
                      type="button"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-brand"
                    >
                      <Phone className="w-4 h-4" />
                      1800-123-4567
                    </Button>
                  </a>
                  <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block" />
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
