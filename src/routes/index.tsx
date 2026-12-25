import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BadgeCheck, Cake, Gem, Hand, House, Palette, Scissors, Sparkles, Star, Utensils } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DemoNotice, Eyebrow, ProductCard, SectionHeading, SiteShell, WorkPreviewCard } from "@/components/marketplace";
import { useDemoStore } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: routeMeta("KaushalKriti — Every skill deserves an opportunity", "Discover handmade Indian creations and flexible work from talented makers.") }),
});

function Index() {
  const { state, setState } = useDemoStore();
  const products = state.products.filter((product) => product.status === "Listed").slice(0, 4);
  const works = state.works.filter((work) => work.status === "Open").slice(0, 3);
  const toggleWish = (productId: string) => setState((prev) => ({
    ...prev,
    wishlist: prev.wishlist.includes(productId) ? prev.wishlist.filter((id) => id !== productId) : [...prev.wishlist, productId],
  }));

  return (
    <SiteShell active="home">
      <section className="hero-section page-width">
        <div className="hero-copy">
          <Eyebrow>For the hands that make a home</Eyebrow>
          <h1>Every skill deserves <em>an opportunity.</em></h1>
          <p>Turn your creativity, talent and everyday skills into meaningful income. Discover handmade products and flexible work made with care.</p>
          <div className="hero-actions"><Button asChild className="kk-button kk-button--primary kk-button--large"><Link to="/explore">Explore products <ArrowUpRight size={17} /></Link></Button><Button asChild variant="outline" className="kk-button kk-button--outline kk-button--large"><Link to="/register">Start earning <ArrowRight size={16} /></Link></Button></div>
          <div className="hero-proof"><div className="avatar-stack"><span>AS</span><span>MK</span><span>RS</span><span>+</span></div><div><strong>Made by real people,</strong><small>and the skills they’re proud of.</small></div><span className="hero-proof__divider" /><span className="proof-rating"><span>★★★★★</span><small>4.9 maker love</small></span></div>
        </div>
        <div className="hero-visual"><img src="/kaushalkriti-makers.jpg" alt="Indian women cooking, painting, knitting, and making handmade jewelry" width={1792} height={1008} fetchPriority="high" /><div className="hero-image-caption"><span className="hero-caption-icon"><Hand size={17} /></span><span><strong>Made by hand, shared with heart</strong><small>A community built around your craft</small></span><BadgeCheck size={20} className="caption-check" /></div><div className="hero-sticker"><span>Local skills.</span><strong>Lasting impact.</strong><Sparkles size={16} /></div></div>
        <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
      </section>
      <section className="trust-strip"><div className="page-width trust-strip__inner"><span><BadgeCheck size={17} /> Skilled makers, seen</span><span><BadgeCheck size={17} /> Flexible work, your way</span><span><BadgeCheck size={17} /> Local, thoughtful finds</span></div></section>
      <section className="category-section page-width section-space"><SectionHeading eyebrow="Find your kind of handmade" title="A little something for every skill" description="From family recipes to careful stitches, there’s a place for what you know how to do." action={<Link to="/explore" className="text-link">Browse all categories <ArrowRight size={15} /></Link>} /><div className="category-grid">{[
        { name: "Homemade food", icon: Utensils, wash: "food" }, { name: "Art & painting", icon: Palette, wash: "art" }, { name: "Knitting & crochet", icon: Hand, wash: "knit" }, { name: "Stitching & tailoring", icon: Scissors, wash: "stitch" }, { name: "Handmade jewellery", icon: Gem, wash: "jewel" }, { name: "Baking", icon: Cake, wash: "bake" }, { name: "Home decoration", icon: House, wash: "home" }, { name: "Other skills", icon: Sparkles, wash: "other" },
      ].map(({ name, icon: Icon, wash }) => <Link key={name} to="/explore" className={`category-tile category-tile--${wash}`}><span className="category-tile__icon"><Icon size={20} strokeWidth={1.7} /></span><span>{name}</span><ArrowUpRight size={15} className="category-tile__arrow" /></Link>)}</div></section>
      <section className="products-section section-space"><div className="page-width"><SectionHeading eyebrow="Small-batch, big-hearted" title="Made with care, chosen by you" description="Thoughtful things made one at a time by makers who put a little piece of themselves in every order." action={<Link to="/explore" className="text-link">Explore everything <ArrowRight size={15} /></Link>} /><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} wished={state.wishlist.includes(product.id)} onWish={toggleWish} />)}</div></div></section>
      <section className="opportunities-section page-width section-space"><div className="opportunities-intro"><Eyebrow>Good work finds its people</Eyebrow><h2>Small projects.<br /><em>Meaningful income.</em></h2><p>One birthday order, a custom painting, a few careful stitches. Find work that fits your time and your talents.</p><Button asChild className="kk-button kk-button--primary"><Link to="/work">Find work that fits <ArrowRight size={15} /></Link></Button></div><div className="opportunities-grid">{works.map((work) => <WorkPreviewCard key={work.id} title={work.title} skill={work.requiredSkills.join(" · ")} budget={`₹${work.budget.toLocaleString("en-IN")}`} deadline={new Date(work.deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })} />)}</div></section>
      <section className="how-section section-space"><div className="page-width"><SectionHeading eyebrow="It starts with what you know" title="Your skill, your next step" centered /><div className="how-grid">{[
        { n: "01", title: "Create your profile", text: "Tell us what you love making, and what you’re good at." }, { n: "02", title: "Showcase your skills", text: "Build a portfolio that feels like you and the work you do." }, { n: "03", title: "Find your people", text: "Meet customers and discover small projects made to fit." }, { n: "04", title: "Earn with confidence", text: "Track orders, applications and what your work brings in." },
      ].map((step) => <article key={step.n} className="how-card"><span>{step.n}</span><div className="how-card__line" /><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>
      <section className="match-promo page-width section-space"><div className="match-promo__content"><Eyebrow>KritiMatch · work that fits you</Eyebrow><h2>The right opportunity<br />can be closer than you think.</h2><p>Share your skills. We’ll show you work that matches — no guesswork, just a good place to begin.</p><Button asChild className="kk-button kk-button--light"><Link to="/match">Find your match <ArrowRight size={15} /></Link></Button></div><div className="match-promo__visual"><div className="match-orb match-orb--one" /><div className="match-orb match-orb--two" /><div className="match-score-card"><span className="match-score-card__spark"><Sparkles size={16} /></span><small>YOUR SKILLS × OPPORTUNITY</small><strong>94<sup>%</sup></strong><span>Made for you</span><div className="match-tags"><i>Knitting</i><i>Handmade gifts</i></div></div><div className="match-float match-float--top"><span>✓</span> Skills align</div><div className="match-float match-float--bottom"><span>₹</span> Your next earning</div></div></section>
      <section className="testimonials-section page-width section-space"><SectionHeading eyebrow="Notes from the community" title="A little love goes a long way" action={<span className="testimonial-rating"><Star size={15} fill="currentColor" /> 4.9/5 from our demo makers</span>} /><div className="testimonial-grid">{[
        { quote: "I always knew how to knit. Now I know how to share it with people who truly value it.", name: "Asha Verma", label: "Maker · Jaipur", initials: "AV" }, { quote: "The ladoos tasted like home. Finding Meera here felt like finding a little piece of my childhood.", name: "Nandita P.", label: "Customer · Pune", initials: "NP" }, { quote: "A small order turned into a steady stream of kind customers. That confidence means a lot.", name: "Meera Sharma", label: "Home chef · Jaipur", initials: "MS" },
      ].map((item) => <article className="testimonial-card" key={item.name}><div className="testimonial-stars">★★★★★</div><p>“{item.quote}”</p><div className="testimonial-author"><span>{item.initials}</span><div><strong>{item.name}</strong><small>{item.label}</small></div></div></article>)}</div></section>
      <div className="page-width"><DemoNotice /></div>
    </SiteShell>
  );
}
