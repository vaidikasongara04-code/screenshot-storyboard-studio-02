import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Heart, MessageSquareText, Package, Plus, Star, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { DashboardFrame, DashboardGreeting, DemoNotice, EmptyState, KpiCard } from "@/components/marketplace";
import { createDemoId, formatRupees, useDemoStore } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/customer")({
  component: CustomerDashboard,
  head: () => ({ meta: routeMeta("Customer space | KaushalKriti", "Keep track of your orders, work requests, maker applications, and favorite creators.") }),
});

function CustomerDashboard() {
  const { state, setState } = useDemoStore();
  const [reviewSaved, setReviewSaved] = useState(false);
  const name = state.user?.name ?? "Ananya Rao";
  const applications = state.applications.filter((application) => state.works.some((work) => work.id === application.workId));

  function saveReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const maker = String(data.get("maker") ?? "").trim();
    const message = String(data.get("review") ?? "").trim();
    if (!maker || message.length < 8) return;
    setState((prev) => ({ ...prev, reviews: [{ id: createDemoId("review"), maker, author: name, message, rating: 5 }, ...prev.reviews] }));
    setReviewSaved(true);
    event.currentTarget.reset();
  }

  function chooseMaker(applicationId: string) {
    setState((prev) => ({ ...prev, applications: prev.applications.map((application) => application.id === applicationId ? { ...application, status: "Accepted" } : application) }));
  }

  function toggleFavorite(maker: string) {
    setState((prev) => ({ ...prev, favoriteMakers: prev.favoriteMakers.includes(maker) ? prev.favoriteMakers.filter((item) => item !== maker) : [...prev.favoriteMakers, maker] }));
  }

  return (
    <DashboardFrame role="customer" active="Overview">
      <DashboardGreeting title={`Welcome, ${name.split(" ")[0]}.`} subtitle="Your next favorite handmade find might be one click away." action={<Button asChild className="kk-button kk-button--primary"><Link to="/work"><Plus size={15} /> Post a work request</Link></Button>} />
      <DemoNotice />
      <div className="kpi-grid kpi-grid--customer"><KpiCard label="Orders placed" value="12" note="Across 7 makers" icon={<Package size={18} />} tone="sage" /><KpiCard label="Work requests" value={String(state.works.filter((work) => work.status === "Open").length)} note="Looking for your maker" icon={<MessageSquareText size={18} />} tone="terracotta" /><KpiCard label="Applications received" value={String(applications.length)} note="Ready for your review" icon={<UserRound size={18} />} tone="brown" /><KpiCard label="Favourite makers" value={String(state.favoriteMakers.length)} note="Good work worth remembering" icon={<Heart size={18} />} tone="sage" /></div>
      <div className="dashboard-grid dashboard-grid--lower"><section className="dashboard-panel" id="applications-received"><div className="panel-heading"><div><span className="section-eyebrow">People ready to help</span><h2>Applications received</h2></div><span className="skills-count">{applications.length}</span></div>{applications.length ? <div className="received-list">{applications.map((application) => {const work = state.works.find((item) => item.id === application.workId); return <article className="received-application" key={application.id}><span className="avatar-circle">{application.makerName.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div className="received-application__body"><div className="received-application__heading"><strong>{application.makerName}</strong><span className={`status-pill status-pill--${application.status === "Accepted" ? "green" : "amber"}`}>{application.status}</span></div><small>For {work?.title ?? "your project"} · {work ? formatRupees(work.budget) : "Budget shared"}</small><p>“{application.proposal}”</p>{application.status === "Pending" ? <Button size="sm" className="kk-button kk-button--primary kk-button--small" onClick={() => chooseMaker(application.id)}>Choose this maker <Check size={14} /></Button> : application.status === "Accepted" ? <span className="inline-success"><Check size={14} /> Maker selected for this demo</span> : <span className="form-hint">Not selected</span>}</div></article>;})}</div> : <EmptyState title="No applications yet" description="When makers apply to your work, they’ll show up here." />}</section>
        <section className="dashboard-panel" id="favourite-makers"><div className="panel-heading"><div><span className="section-eyebrow">Makers you admire</span><h2>Favourite makers</h2></div><Heart size={18} className="favorite-heading-icon" /></div>{state.favoriteMakers.length ? <div className="favorite-maker-list">{state.favoriteMakers.map((maker, index) => <article className="favorite-maker" key={maker}><span className={`maker-avatar maker-avatar--${index % 3}`}>{maker.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><strong>{maker}</strong><small>{index === 0 ? "Homemade treats · Jaipur" : "Handmade finds · India"}</small></div><Button variant="ghost" size="icon" aria-label={`Remove ${maker} from favourites`} onClick={() => toggleFavorite(maker)}><Heart size={17} fill="currentColor" /></Button></article>)}</div> : <EmptyState title="Save makers you love" description="Find a favorite in the marketplace and come back anytime." action={<Button asChild variant="outline" className="kk-button kk-button--outline"><Link to="/explore">Explore makers</Link></Button>} />}</section></div>
      <div className="dashboard-grid dashboard-grid--lower"><section className="dashboard-panel" id="order-history"><div className="panel-heading"><div><span className="section-eyebrow">A little history</span><h2>Order history</h2></div><Link to="/explore" className="text-link">Find more <ArrowRight size={14} /></Link></div><div className="order-history-list">{[
        { name: "Saffron & pistachio laddoos", maker: "Meera's Kitchen", amount: 960, date: "12 Dec 2026", status: "Delivered", productId: "product-laddoo" },
        { name: "Terracotta petal earrings", maker: "Ritu's Little Things", amount: 690, date: "03 Dec 2026", status: "Delivered", productId: "product-jewelry" },
      ].map((order) => <article className="order-row" key={order.productId}><span className="order-row__icon"><Package size={18} /></span><div><strong>{order.name}</strong><small>{order.maker} · {order.date}</small></div><strong>{formatRupees(order.amount)}</strong><span className="status-pill status-pill--green">{order.status}</span><Link to="/product/$productId" params={{ productId: order.productId }} aria-label={`View ${order.name}`}><ArrowRight size={15} /></Link></article>)}</div></section>
        <section className="dashboard-panel" id="reviews"><div className="panel-heading"><div><span className="section-eyebrow">Pass on a little kindness</span><h2>Leave a review</h2></div><Star size={18} className="review-average" /></div><form className="review-form" onSubmit={saveReview}><label>Maker’s name<input name="maker" required placeholder="e.g. Meera's Kitchen" /></label><label>Your note<textarea name="review" required minLength={8} rows={3} placeholder="What did you love about the work?" /></label><Button type="submit" className="kk-button kk-button--primary">Share a kind word <ArrowRight size={14} /></Button>{reviewSaved && <span className="inline-success"><Check size={14} /> Review saved in this browser</span>}</form></section></div>
    </DashboardFrame>
  );
}