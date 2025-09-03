import React from "react";
import { motion } from "framer-motion";
import { Search, Star, Filter, ChevronRight, X, Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import blackbag1 from "@/assets/Bags Photos/Black bag1.jpg";
import blackbag2 from "@/assets/Bags Photos/Black bag2.jpg";
import blackbag3 from "@/assets/Bags Photos/Black bag3.jpg";
import blackbag4 from "@/assets/Bags Photos/Black bag4.jpg";
import yellowbag1 from "@/assets/Bags Photos/Yellow bag1.jpg";
import yellowbag2 from "@/assets/Bags Photos/Yellow bag2.jpg"
import yellowbag3 from "@/assets/Bags Photos/Yellow bag3.jpg"
import beigebag1 from "@/assets/Bags Photos/Beige bag1.jpg"
import beigebag2 from "@/assets/Bags Photos/Beige bag2.jpg"
import beigebag3 from "@/assets/Bags Photos/Beige bag3.jpg"
import beigebag4 from "@/assets/Bags Photos/Beige bag4.jpg"
import brown1 from "@/assets/Bags Photos/Brown and cream1.jpg"
import brown2 from "@/assets/Bags Photos/Brown and cream2.jpg"
import brown3 from "@/assets/Bags Photos/Brown and cream2.jpg"

// --------------------------------------------------
// CONFIG
// --------------------------------------------------
const CONTACT_EMAIL = "olwethumpayise@gmail.com"; // TODO: change to your email
const currency = (n) => new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(n);

// --------------------------------------------------
// Mock catalogue data (examples)
// For local images, import like:  import bag1a from "@/assets/bag1.jpg";
// Then set images: [bag1a, bag1b, ...]
// --------------------------------------------------
const PRODUCTS = [
  {
    id: "1",
    name: "Luna Black Edition",
    price: 299,
    rating: 4.9,
    //reviews: 114,
    color: "Black",
    category: "Crossbody",
    badge: "New",
    images: [
    blackbag1,
    blackbag2,
    blackbag4
    ],
  },
  {
    id: "2",
    name: "Marigold Luxe",
    price: 349,
    rating: 4.7,
    //reviews: 86,
    color: "Mustard",
    category: "Top‑Handle",
    badge: "Bestseller",
    images: [
      yellowbag1,
      yellowbag2,
      yellowbag3
    ],
  },
    {
    id: "3",
    name: "Aurora Beige Elegance",
    price: 330,
    rating: 4.7,
    //reviews: 86,
    color: "Beige",
    category: "Top‑Handle",
    badge: "",
    images: [
      beigebag3,
      beigebag2,
      beigebag1
    ],
  },
      {
    id: "4",
    name: "The Palma Tote",
    price: 210,
    rating: 4.7,
    //reviews: 86,
    color: "Brown & Cream",
    category: "Tote",
    badge: "",
    images: [
      brown3,
      brown2,
      brown1
    ],
  },
];

const CATEGORIES = ["All", "Top‑Handle", "Shoulder", "Hobo", "Crossbody", "Tote", "Clutch", "Satchel", "Box"];
const COLORS = ["Black", "Beige", "Brown & Cream", "Gold", "Mustard", "Champagne"];

// --------------------------------------------------
// UI bits
// --------------------------------------------------
function Rating({ value }) {
  const stars = Math.round(value);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < stars ? "fill-yellow-500 stroke-yellow-500" : "stroke-muted-foreground"}`} />
      ))}
    </div>
  );
}

function ImageGallery({ images = [], name }) {
  const safe = images.length > 0 ? images : ["https://placehold.co/800x1000/png"];
  const [active, setActive] = React.useState(0);
  const current = safe[Math.min(active, safe.length - 1)];
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
        <img src={current} alt={name} className="h-full w-full object-cover" />
      </div>
      {safe.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {safe.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-xl ring-1 transition ${i === active ? "ring-amber-400" : "ring-white/10 hover:ring-white/20"}`}
              aria-label={`thumbnail ${i + 1}`}
            >
              <img src={src} alt={`${name} ${i + 1}`} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  const cover = product.images?.[0];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Card className="group relative overflow-hidden rounded-3xl border-0 bg-gradient-to-b from-zinc-900/40 to-black/80 shadow-xl ring-1 ring-white/10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.18),transparent_40%)]" />
        <div className="relative aspect-[4/5] overflow-hidden">
          <img src={cover} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            {product.badge && (
              <Badge className="bg-amber-500/90 text-black backdrop-blur supports-[backdrop-filter]:bg-amber-400/80">{product.badge}</Badge>
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
            <div className="rounded-2xl bg-black/60 p-2 backdrop-blur ring-1 ring-white/10">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" className="w-full rounded-xl bg-zinc-800/80 text-zinc-100 hover:bg-zinc-700">
                    View details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl border-zinc-800 bg-zinc-950/95 text-zinc-100 backdrop-blur">
                  <DialogHeader>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-tight">{product.name}</h3>
                      {product.badge && <Badge className="bg-amber-500/90 text-black">{product.badge}</Badge>}
                    </div>
                  </DialogHeader>
                  <div className="grid gap-6 md:grid-cols-2">
                    <ImageGallery images={product.images} name={product.name} />
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Rating value={product.rating} />
                          {/* <span className="text-sm text-zinc-400">({product.reviews})</span> */}
                        </div>
                        <div className="text-2xl font-semibold text-amber-400">{currency(product.price)}</div>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-300">
                        To purchase, email us with the product name and we will assist you with payment & delivery.
                      </p>
                      <div className="flex items-center gap-3 text-sm text-zinc-300">
                        <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">Colour: {product.color}</span>
                        <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">Category: {product.category}</span>
                      </div>
                      <div className="pt-2">
                        <a
                          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Purchase inquiry: " + product.name)}&body=${encodeURIComponent("Hi, I'm interested in the " + product.name + ". Please share availability, payment options, and delivery details.")}`}
                          className="inline-flex w-full items-center justify-center rounded-xl bg-amber-400 px-4 py-2 font-medium text-black hover:bg-amber-300"
                        >
                          <Mail className="mr-2 h-4 w-4" /> Email to purchase
                        </a>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
        <CardContent className="relative space-y-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-medium tracking-tight text-zinc-100">{product.name}</h3>
              <p className="text-sm text-zinc-400">{product.color}</p>
            </div>
            <div className="text-lg font-semibold text-amber-400">{currency(product.price)}</div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function HandbagCatalogue() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [color, setColor] = React.useState("All");
  const [priceRange, setPriceRange] = React.useState([0, 3200]);
  const [sort, setSort] = React.useState("featured");

  const filtered = React.useMemo(() => {
    let items = PRODUCTS.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (category !== "All") items = items.filter((p) => p.category === category);
    if (color !== "All") items = items.filter((p) => p.color === color);
    if (query) items = items.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
    if (sort === "rating") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [query, category, color, priceRange, sort]);

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#0b0b0b_0%,_#000_60%)] text-zinc-100">
      {/* Top bar */}
      <div className="relative z-20 border-b border-white/10 bg-black/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-black shadow-[0_0_40px_rgba(212,175,55,0.35)]">
              <Check className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-[0.2em] text-amber-400">EVER LUX</span>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <div className="relative w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search handbags…"
                className="w-full rounded-2xl border-white/10 bg-white/5 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-amber-400"
              />
            </div>
          </div>
          <div className="md:hidden" />
        </div>
      </div>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(60%_50%_at_50%_30%,black,transparent)]">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 md:flex-row md:gap-12 md:py-20">
          <div className="flex-1">
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-semibold tracking-tight md:text-6xl">
              A curated catalogue of <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">Stylish handbags</span>
            </motion.h1>
            <p className="mt-4 max-w-xl text-zinc-300">Browse styles and prices. To purchase, email us directly—no checkout required.</p>
            <div className="mt-6">
              <Button className="rounded-xl bg-amber-400 text-black hover:bg-amber-300">
                Explore collection <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
              <img src={blackbag1} alt="Hero handbag" className="h-[420px] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="text-sm text-zinc-300">Featured: Luna Black Edition</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls & catalogue */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="hidden items-center gap-3 md:flex">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-2 text-sm ring-1 transition ${category === c ? "bg-amber-400 text-black ring-amber-400" : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-1 items-center gap-3 md:justify-end">
            <div className="hidden md:block">
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-44 rounded-xl border-white/10 bg-white/5 text-zinc-100">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="border-zinc-800 bg-zinc-950 text-zinc-100">
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[280px,1fr]">
          <aside className="sticky top-6 hidden self-start rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur md:block">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-amber-400">Refine</h3>
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-xs text-zinc-400">Price</p>
                <Slider value={priceRange} min={0} max={3500} step={100} onValueChange={setPriceRange} className="my-4" />
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <span>{currency(priceRange[0])}</span>
                  <span>{currency(priceRange[1])}</span>
                </div>
              </div>
              <Separator className="bg-white/10" />
              <div>
                <p className="mb-2 text-xs text-zinc-400">Colour</p>
                <div className="flex flex-wrap gap-2">
                  {["All", ...COLORS].map((col) => (
                    <button key={col} onClick={() => setColor(col)} className={`rounded-full px-3 py-1.5 text-xs ring-1 transition ${color === col ? "bg-amber-400 text-black ring-amber-400" : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"}`}>
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div>
            {/* Mobile search & sort */}
            <div className="mb-4 flex items-center gap-3 md:hidden">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search handbags…" className="w-full rounded-2xl border-white/10 bg-white/5 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500" />
              </div>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-40 rounded-xl border-white/10 bg-white/5 text-zinc-100">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="border-zinc-800 bg-zinc-950 text-zinc-100">
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 bg-black/40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-black">
                <Check className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold tracking-[0.2em] text-amber-400">EVER LUX</span>
            </div>
            <p className="text-sm text-zinc-400">Catalogue only — purchases via email.</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Contact</h4>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300">
              <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Info</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Handcrafted quality</li>
              <li>Secure EFT options</li>
              <li>Courier delivery nationwide</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Newsletter</h4>
            <p className="text-xs text-zinc-500">Coming soon</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Ever Lux. All rights reserved.</div>
      </footer>
    </div>
  );
}
