import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownWideNarrow, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyState, ProductCard, SectionHeading, SiteShell } from "@/components/marketplace";
import { useDemoStore } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/explore")({
  component: ExplorePage,
  head: () => ({ meta: routeMeta("Explore handmade products | KaushalKriti", "Shop thoughtful handmade and homemade finds from independent makers across India.") }),
});

const categories = ["All creations", "Homemade Food", "Art & Painting", "Knitting & Crochet", "Stitching & Tailoring", "Handmade Jewellery", "Baking", "Home Decoration"];

function ExplorePage() {
  const { state, setState } = useDemoStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All creations");
  const [ascending, setAscending] = useState(true);
  const products = useMemo(() => state.products
    .filter((product) => product.status === "Listed")
    .filter((product) => category === "All creations" || product.category === category)
    .filter((product) => `${product.title} ${product.maker} ${product.category}`.toLowerCase().includes(query.toLowerCase().trim()))
    .sort((left, right) => ascending ? left.price - right.price : right.price - left.price), [state.products, category, query, ascending]);

  const toggleWish = (productId: string) => setState((prev) => ({
    ...prev,
    wishlist: prev.wishlist.includes(productId) ? prev.wishlist.filter((id) => id !== productId) : [...prev.wishlist, productId],
  }));
  const addToCart = (productId: string) => setState((prev) => ({ ...prev, cart: [...prev.cart, productId] }));

  return (
    <SiteShell active="explore">
      <section className="page-hero page-width"><span className="section-eyebrow">Thoughtful things, made by hand</span><h1>Find something <em>made with meaning.</em></h1><p>Shop homegrown favorites, one-of-a-kind art and little treasures from skilled makers.</p></section>
      <section className="marketplace-page page-width">
        <div className="market-toolbar">
          <label className="search-field"><Search size={18} /><input type="search" aria-label="Search handmade products" placeholder="Try ‘knitted’, ‘laddoo’ or a maker’s name" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" className="clear-search" aria-label="Clear search" onClick={() => setQuery("")}><X size={15} /></button>}</label>
          <Button variant="outline" className="kk-button kk-button--outline sort-button" onClick={() => setAscending((value) => !value)}><ArrowDownWideNarrow size={16} /> Price: {ascending ? "low to high" : "high to low"}</Button>
        </div>
        <div className="filter-row" aria-label="Product categories"><span className="filter-label"><SlidersHorizontal size={15} /> Filter</span>{categories.map((item) => <button key={item} type="button" className={`filter-chip${category === item ? " is-active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="market-results"><p><strong>{products.length}</strong> thoughtful finds</p><span>Prices in Indian rupees · Made by independent makers</span></div>
        {products.length ? <div className="product-grid product-grid--market">{products.map((product) => <ProductCard key={product.id} product={product} wished={state.wishlist.includes(product.id)} onWish={toggleWish} onAddToCart={addToCart} />)}</div> : <EmptyState title="No creations just yet" description="Try another word or choose a different category." action={<Button variant="outline" className="kk-button kk-button--outline" onClick={() => { setQuery(""); setCategory("All creations"); }}>Clear filters</Button>} />}
      </section>
    </SiteShell>
  );
}