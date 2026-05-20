import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { paintProducts, productCategories } from "@/data";
import type { PaintProduct, ProductCategory } from "@/types";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { CheckCircle2, Package, Tag, XCircle } from "lucide-react";
import { motion } from "motion/react";

const CATEGORY_TABS = [
  { id: "all", label: "All Products" },
  { id: "interior", label: "Interior" },
  { id: "exterior", label: "Exterior" },
  { id: "wood", label: "Wood" },
  { id: "specialty", label: "Specialty" },
];

const finishColors: Record<string, string> = {
  matte: "bg-muted text-muted-foreground",
  satin: "bg-accent/10 text-accent-foreground",
  glossy: "bg-primary/10 text-primary",
  "semi-gloss": "bg-secondary text-secondary-foreground",
};

function ProductCard({
  product,
  index,
}: { product: PaintProduct; index: number }) {
  const category = productCategories.find(
    (c: ProductCategory) => c.slug === product.categoryId,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.08 }}
      data-ocid={`products.item.${index + 1}`}
    >
      <Link to="/products/$productId" params={{ productId: product.id }}>
        <Card className="overflow-hidden group hover:shadow-brand transition-smooth border-border/60 h-full flex flex-col cursor-pointer">
          {/* Product Image / Color Strip */}
          <div className="relative h-48 overflow-hidden bg-muted/50">
            <div
              className="absolute inset-0 transition-smooth group-hover:scale-105"
              style={{
                background:
                  product.featuredColors && product.featuredColors.length > 1
                    ? `linear-gradient(135deg, ${product.featuredColors.slice(0, 3).join(", ")})`
                    : (product.featuredColors?.[0] ?? "#f5f5f5"),
              }}
            />
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-contain p-3 transition-smooth group-hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            )}
            {/* Color swatches */}
            {product.featuredColors && product.featuredColors.length > 1 && (
              <div className="absolute bottom-3 left-3 flex gap-1.5">
                {product.featuredColors.slice(0, 5).map((hex) => (
                  <div
                    key={hex}
                    className="w-5 h-5 rounded-full border-2 border-white/70 shadow-sm"
                    style={{ background: hex }}
                    title={hex}
                  />
                ))}
              </div>
            )}
            {/* In Stock badge */}
            <div className="absolute top-3 right-3">
              {product.inStock ? (
                <Badge className="bg-card/90 text-foreground border border-border/50 text-xs backdrop-blur-sm">
                  <CheckCircle2 className="h-3 w-3 mr-1 text-green-600" />
                  In Stock
                </Badge>
              ) : (
                <Badge className="bg-card/90 text-muted-foreground border border-border/50 text-xs backdrop-blur-sm">
                  <XCircle className="h-3 w-3 mr-1" />
                  Out of Stock
                </Badge>
              )}
            </div>
          </div>

          <div className="p-4 flex flex-col flex-1 gap-2">
            {/* Category & finish */}
            <div className="flex items-center gap-2 flex-wrap">
              {category && (
                <Badge
                  variant="outline"
                  className="text-xs font-body capitalize"
                >
                  {category.name}
                </Badge>
              )}
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-body capitalize font-medium ${finishColors[product.finish] ?? ""}`}
              >
                {product.finish}
              </span>
            </div>

            {/* Name */}
            <h3 className="font-display font-bold text-base text-foreground leading-snug group-hover:text-primary transition-smooth">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-xs font-body text-muted-foreground line-clamp-2 flex-1">
              {product.description}
            </p>

            {/* Coverage */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-body">
              <Package className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Coverage: {product.coverage}</span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between pt-1 mt-auto border-t border-border/50">
              <div className="flex items-center gap-1">
                <Tag className="h-3.5 w-3.5 text-primary" />
                <span className="font-display font-bold text-primary text-lg">
                  ₹{product.price}
                </span>
                <span className="text-xs text-muted-foreground font-body">
                  {product.priceUnit}
                </span>
              </div>
              <span className="text-xs font-body text-muted-foreground">
                SKU: {product.sku.split("-").slice(-2).join("-")}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function Products() {
  const search = useSearch({ strict: false }) as { category?: string };
  const navigate = useNavigate();
  const activeCategory = search.category ?? "all";

  const filtered =
    activeCategory === "all"
      ? paintProducts
      : paintProducts.filter(
          (p: PaintProduct) => p.categoryId === activeCategory,
        );

  const activeCategoryInfo = productCategories.find(
    (c: ProductCategory) => c.slug === activeCategory,
  );

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-primary font-body font-semibold text-sm uppercase tracking-widest mb-2">
              Nerolac Paint Range
            </p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
              {activeCategoryInfo ? activeCategoryInfo.name : "All Products"}
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl">
              {activeCategoryInfo
                ? activeCategoryInfo.description
                : "Explore our complete range of premium paints, coatings and specialty finishes for every surface and every space."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Category Filter */}
      <div
        className="sticky top-16 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-subtle"
        data-ocid="products.filter_bar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  navigate({
                    to: "/products",
                    search: tab.id === "all" ? {} : { category: tab.id },
                  })
                }
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth ${
                  activeCategory === tab.id
                    ? "bg-primary text-primary-foreground shadow-brand"
                    : "text-foreground hover:text-primary hover:bg-muted/60"
                }`}
                data-ocid={`products.filter.${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-body text-muted-foreground">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div
            className="text-center py-24 bg-muted/30 rounded-2xl border border-border"
            data-ocid="products.empty_state"
          >
            <Package className="h-14 w-14 mx-auto text-muted-foreground/40 mb-4" />
            <h3 className="font-display font-bold text-xl text-foreground mb-2">
              No products found
            </h3>
            <p className="text-muted-foreground font-body">
              Try selecting a different category
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product: PaintProduct, i: number) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
