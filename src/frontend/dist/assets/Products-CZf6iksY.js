import { c as createLucideIcon, i as useSearch, k as useNavigate, j as jsxRuntimeExports, m as motion, L as Link } from "./index-CbPiitsX.js";
import { B as Badge } from "./badge-D2K8D4Vf.js";
import { P as Package, C as Card, a as CircleX } from "./card-FAB-0zto.js";
import { d as paintProducts, p as productCategories } from "./index-6omHLT-7.js";
import { C as CircleCheck } from "./circle-check-CTFbtJC5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const CATEGORY_TABS = [
  { id: "all", label: "All Products" },
  { id: "interior", label: "Interior" },
  { id: "exterior", label: "Exterior" },
  { id: "wood", label: "Wood" },
  { id: "specialty", label: "Specialty" }
];
const finishColors = {
  matte: "bg-muted text-muted-foreground",
  satin: "bg-accent/10 text-accent-foreground",
  glossy: "bg-primary/10 text-primary",
  "semi-gloss": "bg-secondary text-secondary-foreground"
};
function ProductCard({
  product,
  index
}) {
  var _a;
  const category = productCategories.find(
    (c) => c.slug === product.categoryId
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index % 4 * 0.08 },
      "data-ocid": `products.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$productId", params: { productId: product.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden group hover:shadow-brand transition-smooth border-border/60 h-full flex flex-col cursor-pointer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden bg-muted/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 transition-smooth group-hover:scale-105",
              style: {
                background: product.featuredColors && product.featuredColors.length > 1 ? `linear-gradient(135deg, ${product.featuredColors.slice(0, 3).join(", ")})` : ((_a = product.featuredColors) == null ? void 0 : _a[0]) ?? "#f5f5f5"
              }
            }
          ),
          product.image && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              className: "absolute inset-0 w-full h-full object-contain p-3 transition-smooth group-hover:scale-105",
              onError: (e) => {
                e.currentTarget.style.display = "none";
              }
            }
          ),
          product.featuredColors && product.featuredColors.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 flex gap-1.5", children: product.featuredColors.slice(0, 5).map((hex) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-5 h-5 rounded-full border-2 border-white/70 shadow-sm",
              style: { background: hex },
              title: hex
            },
            hex
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: product.inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-card/90 text-foreground border border-border/50 text-xs backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3 mr-1 text-green-600" }),
            "In Stock"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-card/90 text-muted-foreground border border-border/50 text-xs backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3 mr-1" }),
            "Out of Stock"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col flex-1 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            category && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs font-body capitalize",
                children: category.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs px-2 py-0.5 rounded-full font-body capitalize font-medium ${finishColors[product.finish] ?? ""}`,
                children: product.finish
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-snug group-hover:text-primary transition-smooth", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground line-clamp-2 flex-1", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
              "Coverage: ",
              product.coverage
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1 mt-auto border-t border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-3.5 w-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-lg", children: [
                "₹",
                product.price
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: product.priceUnit })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body text-muted-foreground", children: [
              "SKU: ",
              product.sku.split("-").slice(-2).join("-")
            ] })
          ] })
        ] })
      ] }) })
    }
  );
}
function Products() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const activeCategory = search.category ?? "all";
  const filtered = activeCategory === "all" ? paintProducts : paintProducts.filter(
    (p) => p.categoryId === activeCategory
  );
  const activeCategoryInfo = productCategories.find(
    (c) => c.slug === activeCategory
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-body font-semibold text-sm uppercase tracking-widest mb-2", children: "Nerolac Paint Range" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl md:text-5xl text-foreground mb-4", children: activeCategoryInfo ? activeCategoryInfo.name : "All Products" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-lg max-w-2xl", children: activeCategoryInfo ? activeCategoryInfo.description : "Explore our complete range of premium paints, coatings and specialty finishes for every surface and every space." })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "sticky top-16 z-30 bg-card/95 backdrop-blur-md border-b border-border shadow-subtle",
        "data-ocid": "products.filter_bar",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide", children: CATEGORY_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => navigate({
              to: "/products",
              search: tab.id === "all" ? {} : { category: tab.id }
            }),
            className: `shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-smooth ${activeCategory === tab.id ? "bg-primary text-primary-foreground shadow-brand" : "text-foreground hover:text-primary hover:bg-muted/60"}`,
            "data-ocid": `products.filter.${tab.id}`,
            children: tab.label
          },
          tab.id
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground", children: [
        filtered.length,
        " product",
        filtered.length !== 1 ? "s" : "",
        " found"
      ] }) }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-24 bg-muted/30 rounded-2xl border border-border",
          "data-ocid": "products.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-14 w-14 mx-auto text-muted-foreground/40 mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "No products found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Try selecting a different category" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5", children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i }, product.id)) })
    ] })
  ] });
}
export {
  Products as default
};
