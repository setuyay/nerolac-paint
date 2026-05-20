import { c as createLucideIcon, l as useParams, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, m as motion, b as ue } from "./index-CbPiitsX.js";
import { B as Badge } from "./badge-D2K8D4Vf.js";
import { P as Package, a as CircleX, C as Card } from "./card-FAB-0zto.js";
import { d as paintProducts, p as productCategories } from "./index-6omHLT-7.js";
import { C as ChevronRight } from "./chevron-right-C6wbpi3C.js";
import { C as CircleCheck } from "./circle-check-CTFbtJC5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode);
const finishDescriptions = {
  matte: "Flat, non-reflective finish that hides surface imperfections",
  satin: "Soft sheen with slight reflection — easy to clean and durable",
  glossy: "High-shine, mirror-like finish for maximum visual impact",
  "semi-gloss": "Between satin and glossy — popular for trim and feature walls"
};
const finishBadgeClass = {
  matte: "bg-muted text-muted-foreground",
  satin: "bg-accent/10 text-accent-foreground",
  glossy: "bg-primary/10 text-primary",
  "semi-gloss": "bg-secondary text-secondary-foreground"
};
function ProductDetail() {
  var _a, _b, _c;
  const { productId } = useParams({ strict: false });
  const product = paintProducts.find((p) => p.id === productId);
  const [selectedSize, setSelectedSize] = reactExports.useState(
    ((_a = product == null ? void 0 : product.sizes) == null ? void 0 : _a[1]) ?? ((_b = product == null ? void 0 : product.sizes) == null ? void 0 : _b[0]) ?? null
  );
  const [addedToCart, setAddedToCart] = reactExports.useState(false);
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex flex-col items-center justify-center gap-6 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", "data-ocid": "product_detail.error_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-16 w-16 mx-auto text-muted-foreground/30 mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Product not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-6", children: "The product you're looking for doesn't exist." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "gradient-brand text-white rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: "Browse all products" }) })
    ] }) });
  }
  const category = productCategories.find(
    (c) => c.slug === product.categoryId
  );
  const handleAddToCart = () => {
    if (!product.inStock) return;
    setAddedToCart(true);
    ue.success("Added to cart!", {
      description: `${product.name} — ${(selectedSize == null ? void 0 : selectedSize.volume) ?? ""} (₹${(selectedSize == null ? void 0 : selectedSize.price) ?? product.price})`,
      duration: 4e3
    });
    setTimeout(() => setAddedToCart(false), 3e3);
  };
  const currentPrice = (selectedSize == null ? void 0 : selectedSize.price) ?? product.price;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border-b border-border",
        "data-ocid": "product_detail.breadcrumb",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm font-body text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              className: "hover:text-primary transition-smooth",
              children: "Products"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          category && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                search: { category: product.categoryId },
                className: "hover:text-primary transition-smooth",
                children: category.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[200px]", children: product.name })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -30 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "w-full aspect-square rounded-3xl overflow-hidden shadow-brand mb-5 relative bg-card",
                  "data-ocid": "product_detail.color_preview",
                  style: {
                    background: product.featuredColors && product.featuredColors.length > 1 ? `linear-gradient(145deg, ${product.featuredColors.join(", ")})` : ((_c = product.featuredColors) == null ? void 0 : _c[0]) ?? "#f5f5f5"
                  },
                  children: [
                    product.image && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: product.image,
                        alt: product.name,
                        className: "absolute inset-0 w-full h-full object-contain p-6",
                        onError: (e) => {
                          e.currentTarget.style.display = "none";
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: `text-sm px-3 py-1.5 rounded-full font-body font-semibold capitalize backdrop-blur-sm border border-white/20 ${finishBadgeClass[product.finish] ?? ""}`,
                        children: [
                          product.finish,
                          " finish"
                        ]
                      }
                    ) }),
                    !product.inStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/50 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-card text-muted-foreground border border-border text-base px-4 py-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 mr-2" }),
                      "Out of Stock"
                    ] }) })
                  ]
                }
              ),
              product.featuredColors && product.featuredColors.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex gap-3 flex-wrap",
                  "data-ocid": "product_detail.color_swatches",
                  children: product.featuredColors.map((hex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-10 h-10 rounded-xl border border-border/60 shadow-sm swatch-hover",
                        style: { background: hex }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: hex })
                  ] }, hex))
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5, delay: 0.1 },
            className: "flex flex-col gap-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                category && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "font-body text-xs", children: category.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
                  "SKU: ",
                  product.sku
                ] }),
                product.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-green-50 text-green-700 border-green-200 text-xs font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 mr-1" }),
                  "In Stock"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-muted text-muted-foreground text-xs font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3 mr-1" }),
                  "Out of Stock"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl md:text-4xl text-foreground leading-tight", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground leading-relaxed text-base", children: product.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3 bg-muted/40 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wide mb-1", children: "Coverage" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: product.coverage })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-3 bg-muted/40 border-border/50", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground uppercase tracking-wide mb-1", children: "Finish" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground capitalize", children: product.finish }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: finishDescriptions[product.finish] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.size_selector", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold text-foreground mb-2", children: "Select Size" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSize(size),
                    className: `px-4 py-2 rounded-xl border font-body text-sm transition-smooth ${(selectedSize == null ? void 0 : selectedSize.volume) === size.volume ? "border-primary bg-primary/8 text-primary font-semibold" : "border-border text-foreground hover:border-primary/50 hover:bg-muted/50"}`,
                    "data-ocid": `product_detail.size.${size.volume.replace(/\s+/g, "_").toLowerCase()}`,
                    children: [
                      size.volume,
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-muted-foreground", children: [
                        "₹",
                        size.price
                      ] })
                    ]
                  },
                  size.volume
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3 py-4 border-t border-b border-border/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-4xl text-primary", children: [
                  "₹",
                  currentPrice.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-body text-base mb-1", children: selectedSize ? `for ${selectedSize.volume}` : product.priceUnit })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    className: "flex-1 gradient-brand text-white rounded-full font-body font-semibold text-base shadow-brand hover:opacity-90 transition-smooth",
                    onClick: handleAddToCart,
                    disabled: !product.inStock || addedToCart,
                    "data-ocid": "product_detail.add_to_cart_button",
                    children: addedToCart ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 mr-2" }),
                      "Added!"
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5 mr-2" }),
                      product.inStock ? "Add to Cart" : "Out of Stock"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "lg",
                    className: "rounded-full font-body",
                    asChild: true,
                    "data-ocid": "product_detail.back_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
                      "All Products"
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: "Prices are indicative and may vary by location. Contact your nearest Nerolac store for exact pricing and availability." })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-16", "data-ocid": "product_detail.related_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl text-foreground mb-6", children: [
          "More from ",
          (category == null ? void 0 : category.name) ?? "this category"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: paintProducts.filter(
          (p) => p.categoryId === product.categoryId && p.id !== product.id
        ).slice(0, 4).map((related) => {
          var _a2;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products/$productId",
              params: { productId: related.id },
              "data-ocid": `product_detail.related.${related.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden hover:shadow-brand transition-smooth border-border/60 group", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-28 w-full relative transition-smooth group-hover:scale-105",
                    style: {
                      background: related.featuredColors && related.featuredColors.length > 1 ? `linear-gradient(135deg, ${related.featuredColors.slice(0, 3).join(", ")})` : ((_a2 = related.featuredColors) == null ? void 0 : _a2[0]) ?? "#f5f5f5"
                    },
                    children: related.image && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: related.image,
                        alt: related.name,
                        className: "absolute inset-0 w-full h-full object-contain p-2",
                        onError: (e) => {
                          e.currentTarget.style.display = "none";
                        }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-foreground group-hover:text-primary transition-smooth line-clamp-2", children: related.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-body font-semibold text-sm mt-1", children: [
                    "₹",
                    related.price,
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: related.priceUnit })
                  ] })
                ] })
              ] })
            },
            related.id
          );
        }) })
      ] })
    ] })
  ] });
}
export {
  ProductDetail as default
};
