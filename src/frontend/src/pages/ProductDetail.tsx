import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { paintProducts, productCategories } from "@/data";
import type { PaintProduct, PaintProductSize, ProductCategory } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Package,
  ShoppingCart,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const finishDescriptions: Record<string, string> = {
  matte: "Flat, non-reflective finish that hides surface imperfections",
  satin: "Soft sheen with slight reflection — easy to clean and durable",
  glossy: "High-shine, mirror-like finish for maximum visual impact",
  "semi-gloss": "Between satin and glossy — popular for trim and feature walls",
};

const finishBadgeClass: Record<string, string> = {
  matte: "bg-muted text-muted-foreground",
  satin: "bg-accent/10 text-accent-foreground",
  glossy: "bg-primary/10 text-primary",
  "semi-gloss": "bg-secondary text-secondary-foreground",
};

export default function ProductDetail() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const product = paintProducts.find((p: PaintProduct) => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<PaintProductSize | null>(
    product?.sizes?.[1] ?? product?.sizes?.[0] ?? null,
  );
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background">
        <div className="text-center" data-ocid="product_detail.error_state">
          <Package className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Product not found
          </h2>
          <p className="text-muted-foreground font-body mb-6">
            The product you're looking for doesn't exist.
          </p>
          <Button asChild className="gradient-brand text-white rounded-full">
            <Link to="/products">Browse all products</Link>
          </Button>
        </div>
      </div>
    );
  }

  const category = productCategories.find(
    (c: ProductCategory) => c.slug === product.categoryId,
  );

  const handleAddToCart = () => {
    if (!product.inStock) return;
    setAddedToCart(true);
    toast.success("Added to cart!", {
      description: `${product.name} — ${selectedSize?.volume ?? ""} (\u20b9${selectedSize?.price ?? product.price})`,
      duration: 4000,
    });
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const currentPrice = selectedSize?.price ?? product.price;

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div
        className="bg-card border-b border-border"
        data-ocid="product_detail.breadcrumb"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-1.5 text-sm font-body text-muted-foreground">
            <Link
              to="/products"
              className="hover:text-primary transition-smooth"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            {category && (
              <>
                <Link
                  to="/products"
                  search={{ category: product.categoryId }}
                  className="hover:text-primary transition-smooth"
                >
                  {category.name}
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
              </>
            )}
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Visual Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Large product image / color preview */}
            <div
              className="w-full aspect-square rounded-3xl overflow-hidden shadow-brand mb-5 relative bg-card"
              data-ocid="product_detail.color_preview"
              style={{
                background:
                  product.featuredColors && product.featuredColors.length > 1
                    ? `linear-gradient(145deg, ${product.featuredColors.join(", ")})`
                    : (product.featuredColors?.[0] ?? "#f5f5f5"),
              }}
            >
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-6"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
              )}
              {/* Finish label overlay */}
              <div className="absolute bottom-4 left-4">
                <span
                  className={`text-sm px-3 py-1.5 rounded-full font-body font-semibold capitalize backdrop-blur-sm border border-white/20 ${finishBadgeClass[product.finish] ?? ""}`}
                >
                  {product.finish} finish
                </span>
              </div>
              {!product.inStock && (
                <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                  <Badge className="bg-card text-muted-foreground border border-border text-base px-4 py-2">
                    <XCircle className="h-4 w-4 mr-2" />
                    Out of Stock
                  </Badge>
                </div>
              )}
            </div>

            {/* Color swatches */}
            {product.featuredColors && product.featuredColors.length > 1 && (
              <div
                className="flex gap-3 flex-wrap"
                data-ocid="product_detail.color_swatches"
              >
                {product.featuredColors.map((hex) => (
                  <div key={hex} className="flex flex-col items-center gap-1">
                    <div
                      className="w-10 h-10 rounded-xl border border-border/60 shadow-sm swatch-hover"
                      style={{ background: hex }}
                    />
                    <span className="text-xs font-mono text-muted-foreground">
                      {hex}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {/* Category & SKU */}
            <div className="flex items-center gap-2 flex-wrap">
              {category && (
                <Badge variant="outline" className="font-body text-xs">
                  {category.name}
                </Badge>
              )}
              <span className="text-xs text-muted-foreground font-mono">
                SKU: {product.sku}
              </span>
              {product.inStock ? (
                <Badge className="bg-green-50 text-green-700 border-green-200 text-xs font-body">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  In Stock
                </Badge>
              ) : (
                <Badge className="bg-muted text-muted-foreground text-xs font-body">
                  <XCircle className="h-3 w-3 mr-1" />
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Product Name */}
            <h1 className="font-display font-black text-3xl md:text-4xl text-foreground leading-tight">
              {product.name}
            </h1>

            {/* Description */}
            <p className="font-body text-muted-foreground leading-relaxed text-base">
              {product.description}
            </p>

            {/* Coverage & Finish */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3 bg-muted/40 border-border/50">
                <p className="text-xs font-body text-muted-foreground uppercase tracking-wide mb-1">
                  Coverage
                </p>
                <p className="font-body font-semibold text-sm text-foreground">
                  {product.coverage}
                </p>
              </Card>
              <Card className="p-3 bg-muted/40 border-border/50">
                <p className="text-xs font-body text-muted-foreground uppercase tracking-wide mb-1">
                  Finish
                </p>
                <p className="font-body font-semibold text-sm text-foreground capitalize">
                  {product.finish}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  {finishDescriptions[product.finish]}
                </p>
              </Card>
            </div>

            {/* Size Selector */}
            <div data-ocid="product_detail.size_selector">
              <p className="text-sm font-body font-semibold text-foreground mb-2">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: PaintProductSize) => (
                  <button
                    key={size.volume}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl border font-body text-sm transition-smooth ${
                      selectedSize?.volume === size.volume
                        ? "border-primary bg-primary/8 text-primary font-semibold"
                        : "border-border text-foreground hover:border-primary/50 hover:bg-muted/50"
                    }`}
                    data-ocid={`product_detail.size.${size.volume.replace(/\s+/g, "_").toLowerCase()}`}
                  >
                    {size.volume}
                    <span className="ml-2 text-muted-foreground">
                      ₹{size.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="flex items-end gap-3 py-4 border-t border-b border-border/50">
              <span className="font-display font-black text-4xl text-primary">
                ₹{currentPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground font-body text-base mb-1">
                {selectedSize
                  ? `for ${selectedSize.volume}`
                  : product.priceUnit}
              </span>
            </div>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="flex-1 gradient-brand text-white rounded-full font-body font-semibold text-base shadow-brand hover:opacity-90 transition-smooth"
                onClick={handleAddToCart}
                disabled={!product.inStock || addedToCart}
                data-ocid="product_detail.add_to_cart_button"
              >
                {addedToCart ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full font-body"
                asChild
                data-ocid="product_detail.back_button"
              >
                <Link to="/products">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  All Products
                </Link>
              </Button>
            </div>

            {/* Technical note */}
            <p className="text-xs font-body text-muted-foreground">
              Prices are indicative and may vary by location. Contact your
              nearest Nerolac store for exact pricing and availability.
            </p>
          </motion.div>
        </div>

        {/* Related Products */}
        <section className="mt-16" data-ocid="product_detail.related_section">
          <h2 className="font-display font-bold text-2xl text-foreground mb-6">
            More from {category?.name ?? "this category"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {paintProducts
              .filter(
                (p: PaintProduct) =>
                  p.categoryId === product.categoryId && p.id !== product.id,
              )
              .slice(0, 4)
              .map((related: PaintProduct) => (
                <Link
                  key={related.id}
                  to="/products/$productId"
                  params={{ productId: related.id }}
                  data-ocid={`product_detail.related.${related.id}`}
                >
                  <Card className="overflow-hidden hover:shadow-brand transition-smooth border-border/60 group">
                    <div
                      className="h-28 w-full relative transition-smooth group-hover:scale-105"
                      style={{
                        background:
                          related.featuredColors &&
                          related.featuredColors.length > 1
                            ? `linear-gradient(135deg, ${related.featuredColors.slice(0, 3).join(", ")})`
                            : (related.featuredColors?.[0] ?? "#f5f5f5"),
                      }}
                    >
                      {related.image && (
                        <img
                          src={related.image}
                          alt={related.name}
                          className="absolute inset-0 w-full h-full object-contain p-2"
                          onError={(e) => {
                            (
                              e.currentTarget as HTMLImageElement
                            ).style.display = "none";
                          }}
                        />
                      )}
                    </div>
                    <div className="p-3">
                      <p className="font-display font-bold text-sm text-foreground group-hover:text-primary transition-smooth line-clamp-2">
                        {related.name}
                      </p>
                      <p className="text-primary font-body font-semibold text-sm mt-1">
                        ₹{related.price}{" "}
                        <span className="text-muted-foreground font-normal text-xs">
                          {related.priceUnit}
                        </span>
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
