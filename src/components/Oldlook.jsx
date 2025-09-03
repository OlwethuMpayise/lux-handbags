import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Search, Heart, Star, Filter, ChevronRight, X, Minus, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import bag1 from "@/assets/bag1.jpg";
import bag2 from "@/assets/bag2.jpg";
import bag3 from "@/assets/bag3.webp.avif";
import bag4 from "@/assets/bag4.jpg.webp";
import bag5 from "@/assets/bag5.jpeg";
import bag6 from "@/assets/bag6.jpeg";

// ---------- Mock Data ----------
const PRODUCTS = [
  {
    id: "1",
    name: "Aurora Top‑Handle Bag",
    price: 2599,
    rating: 4.9,
    reviews: 114,
    color: "Champagne",
    category: "Top‑Handle",
    badge: "New",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Seraphine Shoulder Bag",
    price: 2199,
    rating: 4.7,
    reviews: 86,
    color: "Onyx",
    category: "Shoulder",
    badge: "Bestseller",
    image: bag1
  },
  {
    id: "3",
    name: "Velvet Crescent",
    price: 1899,
    rating: 4.6,
    reviews: 64,
    color: "Mocha",
    category: "Hobo",
    badge: "Limited",
    image: bag2
  },
  {
    id: "4",
    name: "Opaline Crossbody",
    price: 1699,
    rating: 4.8,
    reviews: 203,
    color: "Ivory",
    category: "Crossbody",
    badge: "Icon",
    image: bag3
  },
  {
    id: "5",
    name: "Noir Mini Tote",
    price: 1999,
    rating: 4.5,
    reviews: 51,
    color: "Black",
    category: "Tote",
    badge: "New",
    image: bag4
  },
  {
    id: "6",
    name: "Gala Evening Clutch",
    price: 1499,
    rating: 4.4,
    reviews: 37,
    color: "Gold",
    category: "Clutch",
    badge: "Limited",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "7",
    name: "Marble Satchel",
    price: 2799,
    rating: 4.9,
    reviews: 128,
    color: "Pearl",
    category: "Satchel",
    badge: "Editor’s Pick",
    image: bag5
  },
  {
    id: "8",
    name: "Caviar Box Bag",
    price: 3099,
    rating: 5.0,
    reviews: 72,
    color: "Black",
    category: "Box",
    badge: "Exclusive",
    image: bag6
  },
];

const CATEGORIES = ["All", "Top‑Handle", "Shoulder", "Hobo", "Crossbody", "Tote", "Clutch", "Satchel", "Box"];
const COLORS = ["Black", "Ivory", "Mocha", "Gold", "Pearl", "Champagne"];

// ---------- Helpers ----------
const currency = (n) => new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(n);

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

function ProductCard({ product, onQuickView, onAddToCart, onToggleWishlist, wishlisted }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Card className="group relative overflow-hidden rounded-3xl border-0 bg-gradient-to-b from-zinc-900/40 to-black/80 shadow-xl ring-1 ring-white/10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.18),transparent_40%)]" />
        <div className="relative aspect-[4/5] overflow-hidden">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            {product.badge && (
              <Badge className="bg-amber-500/90 text-black backdrop-blur supports-[backdrop-filter]:bg-amber-400/80">{product.badge}</Badge>
            )}
          </div>
          <button
            onClick={() => onToggleWishlist(product)}
            className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur ring-1 ring-white/20 transition ${
              wishlisted ? "bg-rose-500/90 text-white" : "bg-black/40 text-white"
            }`}
            aria-label="wishlist"
          >
            <Heart className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
            <div className="rounded-2xl bg-black/60 p-2 backdrop-blur ring-1 ring-white/10">
              <div className="flex gap-2">
                <Button className="flex-1 rounded-xl bg-white/95 text-black hover:bg-white" onClick={() => onAddToCart(product)}>
                  <ShoppingBag className="mr-2 h-4 w-4" /> Add to cart
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="secondary" className="rounded-xl bg-zinc-800/80 text-zinc-100 hover:bg-zinc-700" onClick={() => onQuickView(product)}>
                      Quick view
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl border-zinc-800 bg-zinc-950/95 text-zinc-100 backdrop-blur">
                    <DialogHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold tracking-tight">{product.name}</h3>
                        <Badge className="bg-amber-500/90 text-black">{product.badge ?? ""}</Badge>
                      </div>
                    </DialogHeader>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Rating value={product.rating} />
                            <span className="text-sm text-zinc-400">({product.reviews})</span>
                          </div>
                          <div className="text-2xl font-semibold text-amber-400">{currency(product.price)}</div>
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-300">
                          Crafted with buttery‑soft leather and premium hardware. Lined in suede, finished with hand‑painted edges.
                        </p>
                        <div className="flex items-center gap-3 text-sm text-zinc-300">
                          <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">Colour: {product.color}</span>
                          <span className="inline-flex h-6 items-center rounded-full bg-white/5 px-3 ring-1 ring-white/10">Category: {product.category}</span>
                        </div>
                        <div className="pt-2">
                          <Button className="w-full rounded-xl bg-amber-400 text-black hover:bg-amber-300" onClick={() => onAddToCart(product)}>
                            <ShoppingBag className="mr-2 h-4 w-4" /> Add to cart
                          </Button>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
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
          <div className="flex items-center gap-2">
            <Rating value={product.rating} />
            <span className="text-xs text-zinc-500">{product.reviews} reviews</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CartSheet({ items, setItems }) {
  const subtotal = items.reduce((a, c) => a + c.price * c.qty, 0);
  const updateQty = (id, delta) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p)));
  };
  const removeItem = (id) => setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="rounded-xl bg-amber-400 text-black hover:bg-amber-300">
          <ShoppingBag className="mr-2 h-4 w-4" /> Cart ({items.length})
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-md border-zinc-800 bg-zinc-950/95 text-zinc-100 backdrop-blur">
        <SheetHeader>
          <SheetTitle className="text-xl">Your Cart</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-4">
          {items.length === 0 && <p className="text-sm text-zinc-400">Your cart is empty.</p>}
          {items.map((item) => (
            <div key={item.id} className="flex gap-3 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-xl object-cover" />
              <div className="flex flex-1 items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-medium text-zinc-100">{item.name}</h4>
                  <p className="text-xs text-zinc-400">{item.color}</p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-black/40 px-2 py-1 ring-1 ring-white/10">
                    <button onClick={() => updateQty(item.id, -1)} className="rounded-full p-1 hover:bg-white/10" aria-label="decrease">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-xs">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="rounded-full p-1 hover:bg-white/10" aria-label="increase">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-amber-400">{currency(item.price * item.qty)}</div>
                  <button onClick={() => removeItem(item.id)} className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200">
                    <X className="h-3 w-3" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Separator className="my-6 bg-white/10" />
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-zinc-300">
            <span>Subtotal</span>
            <span className="font-semibold text-amber-400">{currency(subtotal)}</span>
          </div>
          <Button className="w-full rounded-xl bg-white/95 text-black hover:bg-white">Checkout</Button>
          <p className="text-xs text-zinc-500">Duties & taxes calculated at checkout.</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default function LuxHandbagsShop() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [color, setColor] = useState("All");
  const [priceRange, setPriceRange] = useState([1200, 3200]);
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let items = PRODUCTS.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (category !== "All") items = items.filter((p) => p.category === category);
    if (color !== "All") items = items.filter((p) => p.color === color);
    if (query) items = items.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
    if (sort === "rating") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [query, category, color, priceRange, sort]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#0b0b0b_0%,_#000_60%)] text-zinc-100">
      {/* Top bar */}
      <div className="relative z-20 border-b border-white/10 bg-black/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-black shadow-[0_0_40px_rgba(212,175,55,0.35)]">
              <Check className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-[0.2em] text-amber-400">TRUE LUX</span>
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
            <CartSheet items={cart} setItems={setCart} />
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <Button variant="secondary" className="rounded-xl bg-zinc-800 text-zinc-100" onClick={() => setMobileFiltersOpen(true)}>
              <Filter className="mr-2 h-4 w-4" /> Filters
            </Button>
            <CartSheet items={cart} setItems={setCart} />
          </div>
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
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-semibold tracking-tight md:text-6xl"
            >
              Handbags that whisper <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">luxury</span>
            </motion.h1>
            <p className="mt-4 max-w-xl text-zinc-300">
              Meticulous design, timeless silhouettes, and exquisite materials. Discover pieces that elevate every moment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-xl bg-amber-400 text-black hover:bg-amber-300">
                Shop new arrivals <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
              <Button variant="secondary" className="rounded-xl bg-white/10 text-zinc-100 ring-1 ring-white/10 hover:bg-white/20">
                Our story
              </Button>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
              <img
                src={bag3}
                alt="Hero handbag"
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="text-sm text-zinc-300">Featured: Caviar Box in Onyx</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="hidden items-center gap-3 md:flex">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm ring-1 transition ${
                  category === c
                    ? "bg-amber-400 text-black ring-amber-400"
                    : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"
                }`}
              >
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

        {/* Filter row */}
        <div className="mt-6 grid gap-6 md:grid-cols-[280px,1fr]">
          {/* Left sidebar filters (desktop) */}
          <aside className="sticky top-6 hidden self-start rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur md:block">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-amber-400">Refine</h3>
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-xs text-zinc-400">Price</p>
                <Slider value={priceRange} min={1000} max={3500} step={100} onValueChange={setPriceRange} className="my-4" />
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
                    <button
                      key={col}
                      onClick={() => setColor(col)}
                      className={`rounded-full px-3 py-1.5 text-xs ring-1 transition ${
                        color === col ? "bg-amber-400 text-black ring-amber-400" : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div>
            {/* Mobile search & sort */}
            <div className="mb-4 flex items-center gap-3 md:hidden">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search handbags…"
                  className="w-full rounded-2xl border-white/10 bg-white/5 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500"
                />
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
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={() => {}}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  wishlisted={wishlist.some((w) => w.id === p.id)}
                />)
              )}
            </div>

            {/* Pager */}
            <div className="mt-10 flex items-center justify-center">
              <Button variant="secondary" className="rounded-xl bg-white/10 text-zinc-100 ring-1 ring-white/10 hover:bg-white/20">
                Load more
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur" onClick={() => setMobileFiltersOpen(false)} />
      )}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 transform bg-zinc-950 p-5 ring-1 ring-white/10 transition-transform duration-300 ${mobileFiltersOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-wide text-amber-400">Filters</h3>
          <button className="rounded-full p-2 hover:bg-white/10" onClick={() => setMobileFiltersOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-xs text-zinc-400">Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3 py-1.5 text-xs ring-1 transition ${
                    category === c ? "bg-amber-400 text-black ring-amber-400" : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <Separator className="bg-white/10" />
          <div>
            <p className="mb-2 text-xs text-zinc-400">Colour</p>
            <div className="flex flex-wrap gap-2">
              {["All", ...COLORS].map((col) => (
                <button
                  key={col}
                  onClick={() => setColor(col)}
                  className={`rounded-full px-3 py-1.5 text-xs ring-1 transition ${
                    color === col ? "bg-amber-400 text-black ring-amber-400" : "bg-white/5 text-zinc-200 ring-white/10 hover:bg-white/10"
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>
          <Separator className="bg-white/10" />
          <div>
            <p className="mb-2 text-xs text-zinc-400">Price</p>
            <Slider value={priceRange} min={1000} max={3500} step={100} onValueChange={setPriceRange} className="my-4" />
            <div className="flex items-center justify-between text-xs text-zinc-300">
              <span>{currency(priceRange[0])}</span>
              <span>{currency(priceRange[1])}</span>
            </div>
          </div>
        </div>
      </div>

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
            <p className="text-sm text-zinc-400">Elevated essentials, responsibly made.</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Shop</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>New Arrivals</li>
              <li>Essentials</li>
              <li>Limited Editions</li>
              <li>Gifting</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Support</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Shipping & Returns</li>
              <li>Care Guide</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-zinc-200">Newsletter</h4>
            <div className="flex gap-2">
              <Input placeholder="Email address" className="rounded-xl border-white/10 bg-white/5 text-zinc-100 placeholder:text-zinc-500" />
              <Button className="rounded-xl bg-amber-400 text-black hover:bg-amber-300">Join</Button>
            </div>
            <p className="mt-2 text-xs text-zinc-500">By subscribing you agree to our privacy policy.</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-zinc-500">© {new Date().getFullYear()} Ever Lux. All rights reserved.</div>
      </footer>
    </div>
  );
}
