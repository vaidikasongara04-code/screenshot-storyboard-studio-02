import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, Check, Eye, Package, Shield, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DashboardFrame, DashboardGreeting, DemoNotice, EmptyState, KpiCard } from "@/components/marketplace";
import { useDemoStore } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/admin")({
  component: AdminDashboard,
  head: () => ({ meta: routeMeta("Admin demo | KaushalKriti", "Review sample marketplace listings, manage demo users, and see platform activity.") }),
});

function AdminDashboard() {
  const { state, setState } = useDemoStore();
  const pendingProducts = state.products.filter((product) => product.status === "Needs review");
  const makers = state.users.filter((user) => user.role === "maker").length;

  function moderate(productId: string, status: "Listed" | "Hidden") {
    setState((prev) => ({ ...prev, products: prev.products.map((product) => product.id === productId ? { ...product, status } : product) }));
  }

  function toggleUser(userId: string) {
    setState((prev) => ({ ...prev, users: prev.users.map((user) => user.id === userId ? { ...user, status: user.status === "Active" ? "Paused" : "Active" } : user) }));
  }

  return (
    <DashboardFrame role="admin" active="Overview">
      <DashboardGreeting title="A thoughtful marketplace starts here." subtitle="A clear view of makers, creations and open opportunities." />
      <DemoNotice />
      <div className="kpi-grid"><KpiCard label="Total users" value={String(state.users.length)} note="Makers and customers" icon={<Users size={18} />} tone="sage" /><KpiCard label="Registered makers" value={String(makers)} note="People sharing their craft" icon={<Shield size={18} />} tone="brown" /><KpiCard label="Listed products" value={String(state.products.filter((product) => product.status === "Listed").length)} note="Available in the marketplace" icon={<Package size={18} />} tone="terracotta" /><KpiCard label="Open opportunities" value={String(state.works.filter((work) => work.status === "Open").length)} note={`${pendingProducts.length} listing needs review`} icon={<AlertCircle size={18} />} tone="sage" /></div>
      <div className="dashboard-grid dashboard-grid--admin"><section className="dashboard-panel dashboard-panel--wide" id="product-moderation"><div className="panel-heading"><div><span className="section-eyebrow">Make room for good work</span><h2>Product moderation</h2></div><span className="status-pill status-pill--amber">{pendingProducts.length} to review</span></div>{pendingProducts.length ? <div className="admin-product-list">{pendingProducts.map((product) => <article className="admin-product-row" key={product.id}><img src={product.image} alt="" width={76} height={66} loading="lazy" /><div><strong>{product.title}</strong><small>{product.maker} · {product.category}</small></div><div className="admin-product-row__actions"><Button size="sm" className="kk-button kk-button--primary kk-button--small" onClick={() => moderate(product.id, "Listed")}><Check size={14} /> Approve</Button><Button size="sm" variant="outline" className="kk-button kk-button--outline kk-button--small" onClick={() => moderate(product.id, "Hidden")}><Eye size={14} /> Hide</Button></div></article>)}</div> : <EmptyState title="All caught up" description="New products waiting for review will appear here." />}</section>
        <section className="dashboard-panel" id="user-management"><div className="panel-heading"><div><span className="section-eyebrow">People behind the work</span><h2>User management</h2></div><Users size={18} className="favorite-heading-icon" /></div><div className="admin-user-list">{state.users.map((user) => <article className="admin-user-row" key={user.id}><span className="avatar-circle">{user.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><strong>{user.name}</strong><small>{user.role} · {user.email}</small></div><span className={`status-pill status-pill--${user.status === "Active" ? "green" : "neutral"}`}>{user.status}</span><Button variant="ghost" size="sm" aria-label={`${user.status === "Active" ? "Pause" : "Restore"} ${user.name}`} onClick={() => toggleUser(user.id)}>{user.status === "Active" ? "Pause" : "Restore"}</Button></article>)}</div></section></div>
      <section className="dashboard-panel dashboard-panel--wide" id="sample-reports"><div className="panel-heading"><div><span className="section-eyebrow">Community care</span><h2>Pending reports</h2></div><span className="status-pill status-pill--amber">2 sample reports</span></div><div className="report-list"><article><span className="report-icon"><AlertCircle size={16} /></span><div><strong>Product description needs a second look</strong><small>Sample report · Product listing · 2 days ago</small></div><Button variant="outline" size="sm" className="kk-button kk-button--outline kk-button--small">Review <ArrowRight size={13} /></Button></article><article><span className="report-icon"><AlertCircle size={16} /></span><div><strong>Customer request may need more detail</strong><small>Sample report · Work listing · 4 days ago</small></div><Button variant="outline" size="sm" className="kk-button kk-button--outline kk-button--small">Review <ArrowRight size={13} /></Button></article></div></section>
    </DashboardFrame>
  );
}