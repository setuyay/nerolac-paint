import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { colorCategories, colorSwatches } from "@/data";
import type { ColorSwatch } from "@/types";
import { Check, Copy, Eye, Palette, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : null;
}

function isLightColor(hex: string): boolean {
  const rgb = hexToRgb(hex);
  if (!rgb) return true;
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.55;
}

interface SwatchCardProps {
  swatch: ColorSwatch;
  index: number;
  onSelect: (swatch: ColorSwatch) => void;
}

function SwatchCard({ swatch, index, onSelect }: SwatchCardProps) {
  const light = isLightColor(swatch.hex);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.03, 0.35), duration: 0.3 }}
      className="group cursor-pointer"
      data-ocid={`colors.swatch.${index + 1}`}
      onClick={() => onSelect(swatch)}
    >
      <div className="relative aspect-square rounded-2xl swatch-hover shadow-sm border border-border/30 mb-3 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundColor: swatch.hex }}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth bg-black/20">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body font-semibold shadow-md ${
              light
                ? "bg-foreground/80 text-background"
                : "bg-background/90 text-foreground"
            }`}
          >
            <Eye className="h-3 w-3" />
            View Details
          </div>
        </div>
      </div>
      <p className="text-sm font-body font-semibold text-foreground truncate leading-tight">
        {swatch.name}
      </p>
      <p className="text-xs font-body text-muted-foreground mt-0.5">
        {swatch.code}
      </p>
      <Badge
        variant="secondary"
        className="mt-1.5 text-xs px-2 py-0 font-body h-5"
      >
        {swatch.category}
      </Badge>
    </motion.div>
  );
}

interface ColorDetailModalProps {
  swatch: ColorSwatch | null;
  open: boolean;
  onClose: () => void;
  palette: string[];
  onAddToPalette: (id: string) => void;
}

function ColorDetailModal({
  swatch,
  open,
  onClose,
  palette,
  onAddToPalette,
}: ColorDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!swatch) return null;

  const rgb = hexToRgb(swatch.hex);
  const light = isLightColor(swatch.hex);
  const inPalette = palette.includes(swatch.id);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(swatch.hex);
    setCopied(true);
    toast.success(`Copied ${swatch.hex} to clipboard`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    >
      <DialogContent
        className="max-w-lg p-0 overflow-hidden border-0 rounded-3xl shadow-2xl"
        data-ocid="colors.detail_modal"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close color detail"
          data-ocid="colors.close_button"
          className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center transition-smooth"
        >
          <X
            className={`h-4 w-4 ${light ? "text-foreground" : "text-white"}`}
          />
        </button>

        {/* Large colour preview */}
        <div
          className="h-56 w-full flex flex-col items-end justify-end p-5"
          style={{ backgroundColor: swatch.hex }}
        >
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy hex code"
            data-ocid="colors.copy_hex_button"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-body font-semibold transition-smooth ${
              light
                ? "bg-foreground/15 hover:bg-foreground/25 text-foreground"
                : "bg-white/20 hover:bg-white/35 text-white"
            }`}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {swatch.hex}
          </button>
        </div>

        {/* Details panel */}
        <div className="bg-card p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground leading-tight">
                {swatch.name}
              </h2>
              <p className="text-muted-foreground font-body text-sm mt-0.5">
                {swatch.code}
              </p>
            </div>
            <Badge variant="secondary" className="font-body shrink-0 mt-1">
              {swatch.category}
            </Badge>
          </div>

          {swatch.description && (
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-5">
              {swatch.description}
            </p>
          )}

          {/* Colour values */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-muted/40 rounded-xl p-3 text-center">
              <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-1">
                HEX
              </p>
              <p className="text-sm font-body font-semibold text-foreground">
                {swatch.hex}
              </p>
            </div>
            {rgb && (
              <div className="bg-muted/40 rounded-xl p-3 text-center col-span-2">
                <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-1">
                  RGB
                </p>
                <p className="text-sm font-body font-semibold text-foreground">
                  {rgb.r}, {rgb.g}, {rgb.b}
                </p>
              </div>
            )}
          </div>

          {/* Applications */}
          {swatch.applications && swatch.applications.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-2">
                Ideal for
              </p>
              <div className="flex flex-wrap gap-2">
                {swatch.applications.map((app) => (
                  <span
                    key={app}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-body font-medium bg-secondary text-secondary-foreground border border-border/50"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={() => onAddToPalette(swatch.id)}
              data-ocid="colors.add_to_palette_button"
              variant={inPalette ? "secondary" : "default"}
              className="flex-1 rounded-full font-body"
            >
              <Palette className="h-4 w-4 mr-2" />
              {inPalette ? "In My Palette" : "Add to Palette"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="rounded-full font-body px-4"
              onClick={handleCopy}
              data-ocid="colors.copy_button"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Colors() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch | null>(
    null,
  );
  const [palette, setPalette] = useState<string[]>([]);

  const filtered = colorSwatches.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.code.toLowerCase().includes(search.toLowerCase()) ||
      s.hex.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToPalette = (id: string) => {
    setPalette((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
    const swatch = colorSwatches.find((s) => s.id === id);
    if (swatch) {
      const alreadyIn = palette.includes(id);
      toast.success(
        alreadyIn
          ? `Removed ${swatch.name} from palette`
          : `Added ${swatch.name} to palette`,
      );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero section */}
      <section className="py-16 bg-card border-b border-border relative overflow-hidden">
        {/* Decorative colour chips */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            "#E2231A",
            "#4A7B9E",
            "#7D8C6A",
            "#E8B84B",
            "#9B7EB8",
            "#2E8B8B",
          ].map((hex, i) => (
            <div
              key={hex}
              className="absolute rounded-full opacity-10"
              style={{
                backgroundColor: hex,
                width: `${80 + i * 30}px`,
                height: `${80 + i * 30}px`,
                top: `${10 + (i % 3) * 30}%`,
                left: `${i * 15}%`,
                transform: "translateY(-50%)",
              }}
            />
          ))}
          {["#C4614A", "#3B5C44", "#2B3D6B", "#D4A017", "#B09CB4"].map(
            (hex, i) => (
              <div
                key={hex}
                className="absolute rounded-full opacity-10"
                style={{
                  backgroundColor: hex,
                  width: `${60 + i * 25}px`,
                  height: `${60 + i * 25}px`,
                  top: `${20 + (i % 2) * 40}%`,
                  right: `${i * 12}%`,
                  transform: "translateY(-50%)",
                }}
              />
            ),
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-body font-semibold text-sm tracking-widest uppercase mb-3">
              10,000+ Shades Available
            </p>
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-4 text-balance">
              Colour Catalogue
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto leading-relaxed">
              Discover our complete range of premium interior and exterior paint
              colours. Every shade crafted to inspire and transform every
              surface in your space.
            </p>
          </motion.div>

          {/* Mini palette preview */}
          <motion.div
            className="flex items-center justify-center gap-2 mt-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {[
              "#F8F5F0",
              "#D4B896",
              "#C4614A",
              "#E2231A",
              "#A8342A",
              "#5D7A5A",
              "#4A7B9E",
              "#E8B84B",
              "#9B7EB8",
              "#2E8B8B",
            ].map((hex, i) => (
              <div
                key={hex}
                className="w-8 h-8 rounded-full border-2 border-card shadow-sm"
                style={{ backgroundColor: hex, transitionDelay: `${i * 40}ms` }}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sticky filters */}
      <section className="sticky top-16 z-30 bg-card/95 backdrop-blur-sm border-b border-border py-4 shadow-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, code, or hex..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 rounded-full font-body"
                data-ocid="colors.search_input"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 flex-1">
              {colorCategories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  data-ocid={`colors.category_filter.${cat.toLowerCase()}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-body font-semibold transition-smooth border ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground border-primary shadow-brand/20 shadow-sm"
                      : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {palette.length > 0 && (
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex -space-x-1.5">
                  {palette.slice(0, 4).map((id) => {
                    const s = colorSwatches.find((sw) => sw.id === id);
                    return s ? (
                      <div
                        key={id}
                        className="w-6 h-6 rounded-full border-2 border-card"
                        style={{ backgroundColor: s.hex }}
                        title={s.name}
                      />
                    ) : null;
                  })}
                </div>
                <span className="text-xs font-body text-muted-foreground">
                  {palette.length} saved
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Swatch grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Count bar */}
          <div className="flex items-center justify-between mb-6">
            <p
              className="text-muted-foreground font-body text-sm"
              data-ocid="colors.count_display"
            >
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-foreground">
                {colorSwatches.length}
              </span>{" "}
              colours
            </p>
            {(search || activeCategory !== "All") && (
              <button
                type="button"
                className="text-xs font-body text-primary hover:underline flex items-center gap-1"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                data-ocid="colors.clear_filters_button"
              >
                <X className="h-3 w-3" /> Clear filters
              </button>
            )}
          </div>

          {/* Empty state */}
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-28"
                data-ocid="colors.empty_state"
              >
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-5 flex items-center justify-center">
                  <Palette className="h-9 w-9 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-2">
                  No colours found
                </h3>
                <p className="text-muted-foreground font-body text-sm mb-5">
                  We couldn't find any colours matching your search.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full font-body"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  data-ocid="colors.empty_state_reset_button"
                >
                  Clear filters
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5"
                data-ocid="colors.swatch_grid"
              >
                {filtered.map((swatch, i) => (
                  <SwatchCard
                    key={swatch.id}
                    swatch={swatch}
                    index={i}
                    onSelect={setSelectedSwatch}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Color detail modal */}
      <ColorDetailModal
        swatch={selectedSwatch}
        open={selectedSwatch !== null}
        onClose={() => setSelectedSwatch(null)}
        palette={palette}
        onAddToPalette={handleAddToPalette}
      />
    </div>
  );
}
