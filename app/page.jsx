 "use client";

import { useMemo, useState } from "react";
import {
  Search, Heart, ArrowUpDown, SlidersHorizontal, ShoppingBag,
  ChevronDown, Sparkles, ShieldCheck, TrendingDown, Menu, X,
  Laptop, Smartphone, Shirt, House, Headphones, PackageSearch
} from "lucide-react";

const products = [
  {
    id: 1, name: "iPhone 16 — 128 Go", brand: "Apple", category: "Téléphones",
    description: "Smartphone · 128 Go · Noir", emoji: "📱", tone: "bg-slate-100",
    offers: [
      { shop: "Amazon", price: 799, shipping: 0 },
      { shop: "Fnac", price: 829, shipping: 0 },
      { shop: "Cdiscount", price: 779, shipping: 4.99 },
      { shop: "Darty", price: 849, shipping: 0 },
    ],
  },
  {
    id: 2, name: "Galaxy S25", brand: "Samsung", category: "Téléphones",
    description: "Smartphone · 256 Go · Bleu nuit", emoji: "📱", tone: "bg-blue-50",
    offers: [
      { shop: "Amazon", price: 749, shipping: 0 },
      { shop: "Fnac", price: 769, shipping: 0 },
      { shop: "Cdiscount", price: 729, shipping: 5 },
    ],
  },
  {
    id: 3, name: "MacBook Air M4", brand: "Apple", category: "Informatique",
    description: "Ordinateur portable · 13 pouces", emoji: "💻", tone: "bg-stone-100",
    offers: [
      { shop: "Amazon", price: 999, shipping: 0 },
      { shop: "Fnac", price: 1029, shipping: 0 },
      { shop: "Darty", price: 1049, shipping: 0 },
    ],
  },
  {
    id: 4, name: "Casque WH-1000XM5", brand: "Sony", category: "Audio",
    description: "Casque sans fil · Réduction de bruit", emoji: "🎧", tone: "bg-violet-50",
    offers: [
      { shop: "Amazon", price: 299, shipping: 0 },
      { shop: "Fnac", price: 319, shipping: 0 },
      { shop: "Darty", price: 309, shipping: 0 },
    ],
  },
  {
    id: 5, name: "Air Max 90", brand: "Nike", category: "Mode",
    description: "Chaussures · Plusieurs tailles", emoji: "👟", tone: "bg-orange-50",
    offers: [
      { shop: "Amazon", price: 119, shipping: 0 },
      { shop: "Cdiscount", price: 109, shipping: 5 },
      { shop: "Fnac", price: 125, shipping: 0 },
    ],
  },
  {
    id: 6, name: "Machine à café Magnifica", brand: "De'Longhi", category: "Maison",
    description: "Expresso broyeur · Noir", emoji: "☕", tone: "bg-amber-50",
    offers: [
      { shop: "Amazon", price: 249, shipping: 0 },
      { shop: "Darty", price: 239, shipping: 0 },
      { shop: "Fnac", price: 259, shipping: 0 },
    ],
  },
];

const categories = [
  { label: "Tout voir", icon: PackageSearch },
  { label: "Téléphones", icon: Smartphone },
  { label: "Informatique", icon: Laptop },
  { label: "Audio", icon: Headphones },
  { label: "Mode", icon: Shirt },
  { label: "Maison", icon: House },
];

const euro = (value) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

function bestOffer(product) {
  return [...product.offers].sort(
    (a, b) => a.price + a.shipping - (b.price + b.shipping)
  )[0];
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tout voir");
  const [sort, setSort] = useState("low");
  const [favorites, setFavorites] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => {
    const result = products.filter((p) => {
      const matchesCategory = category === "Tout voir" || p.category === category;
      const text = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
      return matchesCategory && text.includes(query.toLowerCase().trim());
    });
    return result.sort((a, b) => {
      if (sort === "high") return bestOffer(b).price + bestOffer(b).shipping - (bestOffer(a).price + bestOffer(a).shipping);
      if (sort === "name") return a.name.localeCompare(b.name);
      return bestOffer(a).price + bestOffer(a).shipping - (bestOffer(b).price + bestOffer(b).shipping);
    });
  }, [query, category, sort]);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Search size={21} strokeWidth={2.5} />
            </span>
            <span className="text-xl font-bold tracking-tight">Price<span className="text-indigo-600">Finder</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#catalogue" className="transition hover:text-indigo-600">Comparer les prix</a>
            <a href="#comment-ca-marche" className="transition hover:text-indigo-600">Comment ça marche</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-600 sm:flex">
              <Heart size={16} className="text-indigo-600" />
              <span>{favorites.length} favori{favorites.length > 1 ? "s" : ""}</span>
            </div>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 text-slate-600 md:hidden" aria-label="Ouvrir le menu">
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-slate-100 px-5 py-4 md:hidden">
            <a href="#catalogue" onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium">Comparer les prix</a>
            <a href="#comment-ca-marche" onClick={() => setMobileMenu(false)} className="block py-2 text-sm font-medium">Comment ça marche</a>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden bg-[#111b35]">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-indigo-100">
              <Sparkles size={14} /> Le comparateur qui simplifie vos achats
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Le bon produit.<br /><span className="text-indigo-300">Au meilleur prix.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Comparez les offres de plusieurs boutiques et trouvez le prix qui vous convient.
            </p>
            <div className="mx-auto mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-black/20 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="shrink-0 text-slate-400" size={21} />
                <input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" }); }}
                  onKeyDown={(e) => e.key === "Enter" && document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })}
                  placeholder="Rechercher un produit, une marque..."
                  className="h-12 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
                {query && <button onClick={() => setQuery("")} className="text-xs text-slate-400 hover:text-slate-700">Effacer</button>}
              </div>
              <button onClick={() => document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth" })} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 text-sm font-semibold text-white transition hover:bg-indigo-500">
                Rechercher <Search size={17} />
              </button>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><ShieldCheck size={14} /> Comparaison claire</span>
              <span className="flex items-center gap-1.5"><TrendingDown size={14} /> Prix classés</span>
              <span className="flex items-center gap-1.5"><Heart size={14} /> Favoris</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalogue" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">Sélection PriceFinder</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Comparez les offres</h2>
            <p className="mt-2 text-sm text-slate-500">Explorez les produits et repérez le prix le plus intéressant.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2 w-2 rounded-full bg-amber-400" /> Prix de démonstration
          </div>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setCategory(label)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${category === label ? "border-indigo-600 bg-indigo-600 text-white shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600"}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500"><span className="font-semibold text-slate-900">{filtered.length}</span> produit{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}</p>
          <label className="flex items-center gap-2 text-sm text-slate-500">
            <ArrowUpDown size={16} />
            Trier par
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium text-slate-700 outline-none focus:border-indigo-400">
              <option value="low">Prix le plus bas</option>
              <option value="high">Prix le plus élevé</option>
              <option value="name">Nom du produit</option>
            </select>
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <PackageSearch className="mx-auto text-slate-300" size={40} />
            <h3 className="mt-4 font-semibold">Aucun produit trouvé</h3>
            <p className="mt-2 text-sm text-slate-500">Essayez un autre mot-clé ou changez de catégorie.</p>
            <button onClick={() => { setQuery(""); setCategory("Tout voir"); }} className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-500">Réinitialiser la recherche</button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => {
              const best = bestOffer(product);
              const bestTotal = best.price + best.shipping;
              const isOpen = expanded === product.id;
              const offers = [...product.offers].sort((a, b) => a.price + a.shipping - (b.price + b.shipping));
              return (
                <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className={`relative flex h-44 items-center justify-center ${product.tone}`}>
                    <span className="text-7xl drop-shadow-sm" aria-hidden="true">{product.emoji}</span>
                    <button onClick={() => toggleFavorite(product.id)} aria-label="Ajouter aux favoris" className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105 ${favorites.includes(product.id) ? "text-rose-500" : "text-slate-400 hover:text-rose-500"}`}>
                      <Heart size={19} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                    </button>
                    <span className="absolute bottom-3 left-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-600 backdrop-blur">{product.category}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{product.brand}</p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">{product.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">{product.description}</p>
                    <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-xs text-slate-500">Meilleure offre · {best.shop}</p>
                        <p className="mt-1 text-2xl font-bold tracking-tight text-emerald-600">{euro(bestTotal)}</p>
                        <p className="mt-1 text-[11px] text-slate-400">Livraison {best.shipping === 0 ? "gratuite" : `: ${euro(best.shipping)}`}</p>
                      </div>
                      <button onClick={() => setExpanded(isOpen ? null : product.id)} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:text-indigo-600">
                        {isOpen ? "Fermer" : `${offers.length} offres`} <ChevronDown size={15} className={`transition ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    {isOpen && (
                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Comparaison des boutiques</p>
                        {offers.map((offer, index) => (
                          <div key={offer.shop} className="flex items-center justify-between border-b border-slate-50 py-2.5 last:border-0">
                            <div>
                              <p className="text-sm font-medium text-slate-700">{offer.shop}</p>
                              <p className="text-[11px] text-slate-400">Livraison : {offer.shipping === 0 ? "Gratuite" : euro(offer.shipping)}</p>
                            </div>
                            <div className="text-right">
                              <p className={`text-sm font-bold ${index === 0 ? "text-emerald-600" : "text-slate-800"}`}>{euro(offer.price + offer.shipping)}</p>
                              {index === 0 && <span className="text-[10px] font-semibold text-emerald-600">Meilleur prix</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section id="comment-ca-marche" className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-3 lg:px-8">
          {[
            { icon: Search, title: "1. Recherchez", body: "Saisissez le nom du produit que vous souhaitez acheter." },
            { icon: SlidersHorizontal, title: "2. Comparez", body: "Visualisez les offres et comparez les prix, livraison comprise." },
            { icon: ShoppingBag, title: "3. Choisissez", body: "Repérez l'offre qui vous convient le mieux." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon size={21} /></div>
              <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{body}</p></div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#111b35] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="font-semibold text-white">Price<span className="text-indigo-300">Finder</span></p>
          <p className="text-xs text-slate-400">Prototype v0.2 · Les offres et prix affichés sont fictifs.</p>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} PriceFinder</p>
        </div>
      </footer>
    </main>
  );
}
