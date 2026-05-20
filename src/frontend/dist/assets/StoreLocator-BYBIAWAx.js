import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, A as AnimatePresence, P as Phone } from "./index-CbPiitsX.js";
import { B as Badge } from "./badge-D2K8D4Vf.js";
import { I as Input } from "./input-BvjjmO8E.js";
import { b as stores } from "./index-6omHLT-7.js";
import { S as Search } from "./search-CnEYdY_W.js";
import { M as MapPin } from "./map-pin-BoF0XpJu.js";
import { S as Store } from "./store-DHpgsF1P.js";
import { C as ChevronRight } from "./chevron-right-C6wbpi3C.js";
import { S as Star } from "./star-DkJLcVuv.js";
import { M as Mail } from "./mail-BdguLdDS.js";
import { C as Clock } from "./clock-JarPoVXq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
];
const Map = createLucideIcon("map", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode);
const TYPE_LABELS = {
  flagship: "Colour World",
  dealer: "Authorised Dealer",
  express: "Express Store"
};
const TYPE_COLORS = {
  flagship: "bg-primary/10 text-primary border-primary/30",
  dealer: "bg-accent/10 text-accent-foreground border-accent/20",
  express: "bg-muted text-muted-foreground border-border"
};
function getDirectionsUrl(store) {
  const query = encodeURIComponent(
    `${store.name}, ${store.address}, ${store.city}, ${store.state} ${store.pinCode}`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
function StoreCard({
  store,
  index,
  searchedPin
}) {
  const isPinMatch = searchedPin.length > 0 && store.pinCode.startsWith(searchedPin);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
      transition: { duration: 0.3, delay: Math.min(index, 8) * 0.06 },
      "data-ocid": `store.item.${index + 1}`,
      className: "bg-card rounded-2xl border border-border shadow-subtle hover:shadow-brand/10 hover:border-primary/20 transition-smooth overflow-hidden group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-1 w-full ${store.type === "flagship" ? "bg-primary" : store.type === "dealer" ? "bg-accent" : "bg-muted-foreground/30"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200 flex-1 min-w-0", children: store.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: `shrink-0 text-xs font-medium ${TYPE_COLORS[store.type]}`,
                children: [
                  store.type === "flagship" && /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 mr-1" }),
                  TYPE_LABELS[store.type]
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
                store.address,
                ", ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: store.city }),
                ", ",
                store.state,
                " — ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: store.pinCode }),
                isPinMatch && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 inline-flex items-center gap-1 text-primary text-xs font-semibold", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-3 h-3" }),
                  "Nearby"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `tel:${store.phone.replace(/\s/g, "")}`,
                  className: "hover:text-primary transition-colors duration-200 font-medium",
                  children: store.phone
                }
              )
            ] }),
            store.email && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `mailto:${store.email}`,
                  className: "hover:text-primary transition-colors duration-200 truncate",
                  children: store.email
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 mt-0.5 shrink-0 text-primary/60" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: store.hours })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 pt-4 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: getDirectionsUrl(store),
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": `store.directions_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  type: "button",
                  className: "w-full gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4" }),
                    "Get Directions"
                  ]
                }
              )
            }
          ) })
        ] })
      ]
    }
  );
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.35 },
      "data-ocid": "store.empty_state",
      className: "col-span-full flex flex-col items-center justify-center py-16 px-6 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "No stores found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "We couldn’t find a Nerolac store matching your search. Try searching for a nearby city like Mumbai, Delhi, or Bengaluru." })
      ]
    }
  );
}
function StoreLocator() {
  const [cityQuery, setCityQuery] = reactExports.useState("");
  const [pinQuery, setPinQuery] = reactExports.useState("");
  const [typeFilter, setTypeFilter] = reactExports.useState("all");
  const [hasSearched, setHasSearched] = reactExports.useState(false);
  const [activeCity, setActiveCity] = reactExports.useState("");
  const [activePinCode, setActivePinCode] = reactExports.useState("");
  const [activeType, setActiveType] = reactExports.useState("all");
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
  const filteredStores = reactExports.useMemo(() => {
    if (!hasSearched) return [];
    return stores.filter((s) => {
      const hasTextSearch = activeCity.length > 0 || activePinCode.length > 0;
      const cityMatch = !activeCity || s.city.toLowerCase().includes(activeCity.toLowerCase());
      const pinMatch = !activePinCode || s.pinCode.startsWith(activePinCode);
      const typeMatch = activeType === "all" || s.type === activeType;
      const textMatch = hasTextSearch ? cityMatch && pinMatch : true;
      return textMatch && typeMatch;
    });
  }, [hasSearched, activeCity, activePinCode, activeType]);
  const storesByCity = reactExports.useMemo(() => {
    const groups = {};
    for (const s of stores) {
      const key = `${s.city}, ${s.state}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(s);
    }
    return Object.entries(groups).sort((a, b) => b[1].length - a[1].length);
  }, []);
  const TYPES = [
    { value: "all", label: "All Stores" },
    { value: "flagship", label: "Colour World" },
    { value: "dealer", label: "Dealer" },
    { value: "express", label: "Express" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-card border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-16 md:py-24 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          className: "max-w-2xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block w-8 h-0.5 bg-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-body text-sm font-semibold uppercase tracking-widest", children: "Store Locator" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4", children: [
              "Find a ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Nerolac" }),
              " Store Near You"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-lg leading-relaxed max-w-xl", children: [
              "With",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "50,000+ authorised dealers" }),
              " ",
              "across India, a Nerolac colour expert is always within reach. Find your nearest store, flagship colour world, or express outlet."
            ] })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background border-b border-border sticky top-16 z-10 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-3 items-start lg:items-end", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 w-full lg:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5",
            htmlFor: "city-search",
            children: "City Name"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "city-search",
              "data-ocid": "store.search_input",
              placeholder: "e.g. Mumbai, Delhi, Bengaluru",
              value: cityQuery,
              onChange: (e) => setCityQuery(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleSearch(),
              className: "pl-9"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center self-center lg:mb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm font-medium px-2", children: "or" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 w-full lg:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5",
            htmlFor: "pin-search",
            children: "Postal Code"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pin-search",
              "data-ocid": "store.pin_input",
              placeholder: "6-digit PIN code",
              value: pinQuery,
              maxLength: 6,
              onChange: (e) => setPinQuery(e.target.value.replace(/\D/g, "")),
              onKeyDown: (e) => e.key === "Enter" && handleSearch(),
              className: "pl-9"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-full lg:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5", children: "Store Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-wrap", children: TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `store.type_filter.${t.value}`,
            onClick: () => setTypeFilter(t.value),
            className: `px-3 py-2 rounded-lg text-xs font-semibold border transition-smooth whitespace-nowrap ${typeFilter === t.value ? "bg-primary text-primary-foreground border-primary shadow-brand" : "bg-background text-foreground border-border hover:border-primary/40 hover:text-primary"}`,
            children: t.label
          },
          t.value
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-full lg:w-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 invisible",
            "aria-hidden": true,
            children: "Search"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "store.search_button",
            onClick: handleSearch,
            className: "w-full lg:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-6 gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
              "Search"
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      hasSearched && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-12", "data-ocid": "store.results_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: filteredStores.length > 0 ? `${filteredStores.length} Store${filteredStores.length !== 1 ? "s" : ""} Found` : "No Stores Found" }),
            (activeCity || activePinCode) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              "Results for",
              " ",
              activeCity && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: activeCity }),
              activeCity && activePinCode && " & ",
              activePinCode && /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground font-mono", children: activePinCode }),
              activeType !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " ",
                "—",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: TYPE_LABELS[activeType] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "store.reset_button",
              onClick: handleReset,
              className: "text-sm text-primary hover:underline font-medium",
              children: "Clear search"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: filteredStores.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}, "empty") : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
            children: filteredStores.map((store, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              StoreCard,
              {
                store,
                index: i,
                searchedPin: activePinCode
              },
              store.id
            ))
          },
          "results"
        ) })
      ] }),
      !hasSearched && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-12", "data-ocid": "store.featured_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5 },
              className: "mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Our Store Network" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                  "Explore Nerolac stores across ",
                  storesByCity.length,
                  " major cities in India."
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: storesByCity.map(([cityState, cityStores], groupIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: groupIdx * 0.07 },
              "data-ocid": `store.city_group.${groupIdx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "w-4 h-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: cityState }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                    cityStores.length,
                    " store",
                    cityStores.length !== 1 ? "s" : ""
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: cityStores.map((store, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StoreCard,
                  {
                    store,
                    index: groupIdx * 10 + i,
                    searchedPin: ""
                  },
                  store.id
                )) })
              ]
            },
            cityState
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mb-12", "data-ocid": "store.map_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.3 },
            className: "rounded-2xl border-2 border-dashed border-border bg-muted/30 overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-[3/1] min-h-[200px] flex flex-col items-center justify-center gap-4 p-10 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Map, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-1.5", children: "Interactive Map Coming Soon" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "We're building an interactive store locator map for an even easier experience. Use the search above to find your nearest Nerolac store." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary animate-pulse" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-semibold uppercase tracking-wider", children: "In Development" })
              ] })
            ] })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mb-12", "data-ocid": "store.stats_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl gradient-brand p-8 md:p-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: [
          { number: "50,000+", label: "Authorised Dealers" },
          { number: "11", label: "Cities with Flagship Stores" },
          { number: "28", label: "States Covered" },
          { number: "1,200+", label: "Colour World Studios" }
        ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4, delay: 0.4 + i * 0.08 },
            className: "text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl md:text-4xl font-bold mb-1.5 text-primary-foreground", children: stat.number }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-primary-foreground/80 text-sm", children: stat.label })
            ]
          },
          stat.label
        )) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            "data-ocid": "store.cta_section",
            className: "bg-muted/30 rounded-2xl border border-border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-1.5", children: "Can't find a store near you?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Call our dealer helpline and we'll connect you with the nearest Nerolac partner." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:18001234567", "data-ocid": "store.helpline_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-brand",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                      "1800-123-4567"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-muted-foreground hidden md:block" })
              ] })
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  StoreLocator as default
};
