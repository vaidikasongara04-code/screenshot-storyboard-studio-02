import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Check, CircleDollarSign, Package, Plus, Star, TrendingUp, UserRound, X } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { DashboardFrame, DashboardGreeting, DemoNotice, EmptyState, KpiCard } from "@/components/marketplace";
import { createDemoId, formatRupees, useDemoStore, type Product } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/maker")({
  component: MakerDashboard,
  head: () => ({ meta: routeMeta("Maker space | KaushalKriti", "Manage your maker profile, products, work applications, and customer reviews.") }),
});

function MakerDashboard() {
  const { state, setState } = useDemoStore();
  const [showProductForm, setShowProductForm] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [notice, setNotice] = useState("");
  const name = state.user?.name ?? state.profile.name;
  const makerProducts = state.products.filter((product) => product.maker === name);
  const myApplications = state.applications.filter((application) => application.makerName === name);
  const myReviews = state.reviews.filter((review) => review.maker === name);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const profileName = String(formData.get("profileName") ?? "").trim();
    const bio = String(formData.get("bio") ?? "").trim();
    const skills = String(formData.get("skills") ?? "").split(",").map((skill) => skill.trim()).filter(Boolean);
    setState((prev) => ({ ...prev, profile: { ...prev.profile, name: profileName || prev.profile.name, bio, skills } }));
    setProfileSaved(true);
  }

  function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const product: Product = {
      id: createDemoId("product"),
      title: String(data.get("title") ?? "").trim(),
      maker: name,
      price: Number(data.get("price")),
      category: String(data.get("category") ?? "Other Skills"),
      rating: 5,
      reviewCount: 0,
      image: state.products.find((item) => item.id === "product-knit")?.image ?? "/kaushalkriti-makers.jpg",
      description: String(data.get("description") ?? "").trim(),
      status: "Listed",
    };
    setState((prev) => ({ ...prev, products: [product, ...prev.products] }));
    setNotice("Your creation is now listed in this browser demo.");
    setShowProductForm(false);
    form.reset();
  }

  return (
    <DashboardFrame role="maker" active="Overview">
      <div id="overview"><DashboardGreeting title={`Namaste, ${name.split(" ")[0]}.`} subtitle="Here’s a little look at the good work you’re doing." action={<Button className="kk-button kk-button--primary" onClick={() => setShowProductForm(true)}><Plus size={16} /> Add a product</Button>} /></div>
      <DemoNotice />
      <div className="kpi-grid"><KpiCard label="Completed orders" value="28" note="+4 this month" icon={<Package size={18} />} tone="sage" /><KpiCard label="Active orders" value="6" note="2 need a little care" icon={<TrendingUp size={18} />} tone="brown" /><KpiCard label="Pending applications" value={String(myApplications.filter((app) => app.status === "Pending").length)} note="Your next project may be here" icon={<BriefcaseBusiness size={18} />} tone="terracotta" /><KpiCard label="Estimated earnings" value={formatRupees(18450)} note="This month · demo estimate" icon={<CircleDollarSign size={19} />} tone="sage" /></div>

      <div className="dashboard-grid dashboard-grid--profile">
        <section className="dashboard-panel" id="my-portfolio"><div className="panel-heading"><div><span className="section-eyebrow">A living little portfolio</span><h2>Your maker profile</h2></div><Link to="/match" className="text-link">Find matches <ArrowRight size={14} /></Link></div><div className="profile-completion"><div className="profile-avatar">{name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div><div className="profile-completion__info"><div><strong>Profile strength</strong><span>82% complete</span></div><div className="progress-track"><span style={{ width: "82%" }} /></div><small>A few more photos and your story will shine.</small></div></div><form className="profile-edit-form" onSubmit={saveProfile}><label>Your name<input name="profileName" defaultValue={state.profile.name} /></label><label>My story<textarea name="bio" rows={3} defaultValue={state.profile.bio} /></label><label>Skills, separated by commas<input name="skills" defaultValue={state.profile.skills.join(", ")} /></label><div className="profile-edit-form__bottom"><Button type="submit" variant="outline" className="kk-button kk-button--outline">Save profile</Button>{profileSaved && <span className="inline-success"><Check size={14} /> Saved to this browser</span>}</div></form></section>
        <section className="dashboard-panel dashboard-panel--skills"><div className="panel-heading"><div><span className="section-eyebrow">What your hands know</span><h2>My skills</h2></div><span className="skills-count">{state.profile.skills.length}</span></div><div className="maker-skill-list">{state.profile.skills.map((skill) => <span key={skill}><BadgeCheck size={15} />{skill}</span>)}</div><div className="profile-invite"><span className="profile-invite__spark">✳</span><p>Every skill tells a story. Keep adding to yours.</p><Link to="/match">See what fits <ArrowRight size={14} /></Link></div></section>
      </div>

      <section className="dashboard-panel dashboard-panel--wide" id="my-products"><div className="panel-heading"><div><span className="section-eyebrow">Things made with care</span><h2>My products <span className="subtle-count">{makerProducts.length}</span></h2></div><Button variant="outline" className="kk-button kk-button--outline" onClick={() => setShowProductForm((open) => !open)}><Plus size={15} /> Add product</Button></div>{notice && <p className="form-feedback form-feedback--success" role="status">{notice}</p>}{showProductForm && <form className="post-work-form maker-product-form" onSubmit={addProduct}><div className="form-grid"><label>Product name<input name="title" required placeholder="A thoughtful handmade find" /></label><label>Price (₹)<input name="price" type="number" min="1" required placeholder="850" /></label><label>Category<select name="category"><option>Knitting & Crochet</option><option>Homemade Food</option><option>Art & Painting</option><option>Stitching & Tailoring</option><option>Handmade Jewellery</option><option>Baking</option><option>Home Decoration</option><option>Other Skills</option></select></label><label className="form-grid__full">A few words about it<textarea name="description" rows={3} required minLength={8} placeholder="What makes it special?" /></label></div><Button type="submit" className="kk-button kk-button--primary">List this creation <ArrowRight size={15} /></Button></form>}{makerProducts.length ? <div className="maker-product-list">{makerProducts.map((product) => <article key={product.id} className="maker-product-row"><img src={product.image} alt="" width={72} height={64} loading="lazy" /><div><strong>{product.title}</strong><span>{product.category} · {product.reviewCount} reviews</span></div><strong>{formatRupees(product.price)}</strong><span className={`status-pill status-pill--${product.status === "Listed" ? "green" : "amber"}`}>{product.status}</span><Link to="/product/$productId" params={{ productId: product.id }} aria-label={`View ${product.title}`}><ArrowRight size={16} /></Link></article>)}</div> : <EmptyState title="Your first creation is waiting" description="Add a product to begin sharing what you make." />}</section>

      <div className="dashboard-grid dashboard-grid--lower"><section className="dashboard-panel" id="my-applications"><div className="panel-heading"><div><span className="section-eyebrow">A little work could be next</span><h2>My applications</h2></div><Link to="/work" className="text-link">Find work <ArrowRight size={14} /></Link></div>{myApplications.length ? <div className="application-list">{myApplications.map((application) => {const work = state.works.find((item) => item.id === application.workId); return <article className="application-row" key={application.id}><span className="application-row__icon"><BriefcaseBusiness size={17} /></span><div><strong>{work?.title ?? "A new opportunity"}</strong><small>{work ? formatRupees(work.budget) : "Project details saved"} · {application.proposal}</small></div><span className={`status-pill status-pill--${application.status === "Accepted" ? "green" : application.status === "Pending" ? "amber" : "neutral"}`}>{application.status}</span></article>;})}</div> : <EmptyState title="No applications yet" description="Find a project that feels right and introduce yourself." />}</section><section className="dashboard-panel" id="customer-reviews"><div className="panel-heading"><div><span className="section-eyebrow">Kind words from customers</span><h2>Customer reviews</h2></div><span className="review-average"><Star size={15} fill="currentColor" /> 4.9</span></div>{myReviews.length ? <div className="review-list">{myReviews.map((review) => <article className="review-item" key={review.id}><span className="review-stars">{"★".repeat(review.rating)}</span><p>“{review.message}”</p><div><strong>{review.author}</strong><small>Verified order · Demo</small></div></article>)}</div> : <EmptyState title="Your first review is on its way" description="Every thoughtful order can leave a kind word behind." />}</section></div>
    </DashboardFrame>
  );
}