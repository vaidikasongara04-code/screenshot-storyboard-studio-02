import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart, MapPin, ShieldCheck, ShoppingBag, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductCard, SectionHeading, SiteShell } from "@/components/marketplace";
import { formatRupees, useDemoStore } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/product/$productId")({
  component: ProductDetailPage,
  head: () => ({ meta: routeMeta("A handmade find | KaushalKriti", "Discover thoughtful handmade products from KaushalKriti makers.") }),
});

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const { state, setState } = useDemoStore();
  const product = state.products.find((item) => item.id === productId && item.status === "Listed");
  const related = state.products.filter((item) => item.id !== productId && item.status === "Listed").slice(0, 3);

  if (!product) return <SiteShell active="explore"><div className="page-width product-missing"><span className="section-eyebrow">A small detour</span><h1>This creation isn’t here right now.</h1><p>It may have found a home, or be waiting for approval.</p><Button asChild className="kk-button kk-button--primary"><Link to="/explore"><ArrowLeft size={15} /> Back to the marketplace</Link></Button></div></SiteShell>;

  const wished = state.wishlist.includes(product.id);
  const addToCart = () => setState((prev) => ({ ...prev, cart: [...prev.cart, product.id] }));
  const toggleWish = () => setState((prev) => ({ ...prev, wishlist: prev.wishlist.includes(product.id) ? prev.wishlist.filter((id) => id !== product.id) : [...prev.wishlist, product.id] }));

  return (
    <SiteShell active="explore">
      <div className="page-width product-detail"><Link to="/explore" className="back-link"><ArrowLeft size={15} /> Back to all creations</Link><div className="product-detail__grid"><div className="product-detail__image"><img src={product.image} alt={product.title} width={900} height={700} fetchPriority="high" /></div><div className="product-detail__content"><span className="section-eyebrow">{product.category}</span><h1>{product.title}</h1><div className="product-detail__rating"><Star size={15} fill="currentColor" /> {product.rating.toFixed(1)} <span>({product.reviewCount} kind words)</span></div><strong className="product-detail__price">{formatRupees(product.price)}</strong><p className="product-detail__description">{product.description}</p><div className="maker-byline"><span className="avatar-circle">{product.maker.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><span>Made with care by</span><strong>{product.maker}</strong></div><span className="maker-verified"><ShieldCheck size={16} /> Maker</span></div><div className="product-detail__origin"><MapPin size={16} /> Made in India, with hands that know their craft.</div><div className="product-detail__actions"><Button className="kk-button kk-button--primary kk-button--large" onClick={addToCart}><ShoppingBag size={17} /> Add to bag</Button><Button variant="outline" className={`kk-button kk-button--outline kk-button--large${wished ? " is-wished" : ""}`} onClick={toggleWish}><Heart size={16} fill={wished ? "currentColor" : "none"} /> {wished ? "Saved" : "Save for later"}</Button></div><p className="product-detail__demo">Demo only — no payment is collected and this item isn’t ordered for real.</p></div></div>{related.length > 0 && <section className="related-products"><SectionHeading eyebrow="More good things" title="A few more to love" action={<Link to="/explore" className="text-link">See everything <ArrowRight size={15} /></Link>} /><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}</div>
    </SiteShell>
  );
}