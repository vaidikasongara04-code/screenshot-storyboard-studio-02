import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleUserRound,
  Heart,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { formatRupees, type Product, useDemoStore, type UserRole } from "@/lib/demo-store";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand-lockup${light ? " brand-lockup--light" : ""}`} aria-label="KaushalKriti home">
      <span className="brand-mark" aria-hidden="true">K</span>
      <span className="brand-name">Kaushal<span>Kriti</span><small>Your skill. Your identity. Your income.</small></span>
    </Link>
  );
}

function dashboardPath(role: UserRole): "/maker" | "/customer" | "/admin" {
  if (role === "customer") return "/customer";
  if (role === "admin") return "/admin";
  return "/maker";
}

export function SiteHeader({ active = "" }: { active?: string }) {
  const { state } = useDemoStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const items = [
    { to: "/", label: "Home", id: "home" },
    { to: "/explore", label: "Explore products", id: "explore" },
    { to: "/work", label: "Find work", id: "work" },
    { to: "/match", label: "KritiMatch", id: "match" },
  ] as const;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <BrandLogo />
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={`main-nav__link${active === item.id ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/customer" className="mobile-only-link" onClick={() => setMenuOpen(false)}>Customer space</Link>
          <Link to="/admin" className="mobile-only-link" onClick={() => setMenuOpen(false)}>Admin demo</Link>
        </nav>
        <div className="header-actions">
          <Link to="/explore" className="header-cart" aria-label={`Shopping bag, ${state.cart.length} items`}>
            <ShoppingBag size={19} strokeWidth={1.7} />
            {state.cart.length > 0 && <span className="cart-count">{state.cart.length}</span>}
          </Link>
          {state.user ? (
            <Link to={dashboardPath(state.user.role)} className="header-user"><CircleUserRound size={17} />{state.user.name.split(" ")[0]}</Link>
          ) : (
            <Link to="/login" className="header-login">Log in</Link>
          )}
          <Button asChild className="kk-button kk-button--primary header-join">
            <Link to="/register">Join as a maker <ArrowRight size={15} /></Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <BrandLogo light />
          <p>Good work deserves to be seen.<br />Let’s make room for more of it.</p>
        </div>
        <div className="site-footer__links">
          <div><h3>Discover</h3><Link to="/explore">Handmade products</Link><Link to="/work">Flexible work</Link><Link to="/match">KritiMatch</Link></div>
          <div><h3>Join us</h3><Link to="/register">Become a maker</Link><Link to="/customer">Customer space</Link><Link to="/admin">Admin demo</Link></div>
          <div><h3>Our promise</h3><span>Skills before labels</span><span>Made with care</span><span>Local, by design</span></div>
        </div>
      </div>
      <div className="site-footer__bottom"><span>© 2026 KaushalKriti · A frontend demonstration</span><span>Made with care, for makers everywhere.</span></div>
    </footer>
  );
}

export function SiteShell({ children, active = "" }: { children: ReactNode; active?: string }) {
  return <><SiteHeader active={active} /><main>{children}</main><SiteFooter /></>;
}

export function Eyebrow({ children, icon = <Sparkles size={14} /> }: { children: ReactNode; icon?: ReactNode }) {
  return <span className="eyebrow"><span className="eyebrow__icon">{icon}</span>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading--centered" : ""}`}>
      <div>{eyebrow && <span className="section-eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>
      {action && <div className="section-heading__action">{action}</div>}
    </div>
  );
}

export function ProductCard({
  product,
  wished = false,
  onWish,
  onAddToCart,
}: {
  product: Product;
  wished?: boolean;
  onWish?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
}) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <Link to="/product/$productId" params={{ productId: product.id }} aria-label={`View ${product.title}`}>
          <img src={product.image} alt={product.title} width={720} height={540} loading="lazy" />
        </Link>
        <span className="product-card__category">{product.category}</span>
        {onWish && <Button variant="ghost" size="icon" className={`wishlist-button${wished ? " is-active" : ""}`} aria-label={wished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`} onClick={() => onWish(product.id)}><Heart size={18} fill={wished ? "currentColor" : "none"} /></Button>}
      </div>
      <div className="product-card__body">
        <div className="product-card__title-row"><Link to="/product/$productId" params={{ productId: product.id }} className="product-card__title">{product.title}</Link><span className="product-card__rating"><Star size={13} fill="currentColor" /> {product.rating.toFixed(1)}</span></div>
        <p className="product-card__maker">Made by {product.maker}</p>
        <div className="product-card__bottom"><strong>{formatRupees(product.price)}</strong>{onAddToCart && <Button variant="outline" size="sm" className="kk-button kk-button--outline kk-button--small" onClick={() => onAddToCart(product.id)}>Add to bag</Button>}</div>
      </div>
    </article>
  );
}

export function WorkPreviewCard({ title, skill, budget, deadline }: { title: string; skill: string; budget: string; deadline: string }) {
  return (
    <article className="work-preview-card">
      <div className="work-preview-card__top"><span className="work-icon"><BriefcaseBusiness size={17} /></span><span className="work-open"><i /> Open opportunity</span></div>
      <h3>{title}</h3>
      <p className="work-skill">{skill}</p>
      <div className="work-preview-card__bottom"><span><strong>{budget}</strong><small>budget</small></span><span><strong>{deadline}</strong><small>by</small></span><Link to="/work" aria-label={`View opportunity: ${title}`}><ArrowUpRight size={18} /></Link></div>
    </article>
  );
}

export function KpiCard({ label, value, note, icon, tone = "sage" }: { label: string; value: string; note: string; icon: ReactNode; tone?: "sage" | "terracotta" | "brown" }) {
  return <article className={`kpi-card kpi-card--${tone}`}><div className="kpi-card__icon">{icon}</div><span className="kpi-card__label">{label}</span><strong>{value}</strong><small>{note}</small></article>;
}

const makerNav = [
  { label: "Overview", to: "/maker", icon: LayoutDashboard },
  { label: "My products", to: "/maker", icon: Package },
  { label: "My applications", to: "/maker", icon: BriefcaseBusiness },
  { label: "My portfolio", to: "/maker", icon: BadgeCheck },
];

export function DashboardFrame({
  role,
  active = "Overview",
  children,
}: {
  role: UserRole;
  active?: string;
  children: ReactNode;
}) {
  const { state, setState } = useDemoStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const roleLabel = role === "maker" ? "Maker space" : role === "customer" ? "Customer space" : "Admin console";
  const items = role === "maker" ? makerNav : role === "customer"
    ? [
        { label: "Overview", to: "/customer" as const, icon: LayoutDashboard },
        { label: "My orders", to: "/customer" as const, icon: ShoppingBag },
        { label: "Posted work", to: "/customer" as const, icon: BriefcaseBusiness },
        { label: "Favourite makers", to: "/customer" as const, icon: Heart },
      ]
    : [
        { label: "Overview", to: "/admin" as const, icon: LayoutDashboard },
        { label: "Products", to: "/admin" as const, icon: Package },
        { label: "People", to: "/admin" as const, icon: Users },
        { label: "Reports", to: "/admin" as const, icon: ChartNoAxesCombined },
      ];
  const name = state.user?.name ?? state.profile.name;

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar${mobileOpen ? " dashboard-sidebar--open" : ""}`}>
        <div className="dashboard-sidebar__brand"><BrandLogo /></div>
        <div className="dashboard-side-label">WORKSPACE</div>
        <div className="dashboard-nav">{items.map(({ label, to, icon: Icon }) => <Link key={label} to={to} className={`dashboard-nav__link${active === label ? " is-active" : ""}`} onClick={() => setMobileOpen(false)}><Icon size={17} /><span>{label}</span>{label === "My applications" && <i className="nav-count">2</i>}</Link>)}</div>
        <div className="dashboard-sidebar__bottom">
          <div className="dashboard-help"><span className="help-sparkle"><Sparkles size={16} /></span><strong>A little help goes a long way</strong><p>Questions about your workspace? We’re here.</p><Link to="/work">Explore opportunities <ArrowRight size={13} /></Link></div>
          <div className="sidebar-profile"><span className="avatar-circle">{name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><span><strong>{name}</strong><small>{roleLabel}</small></span><Button variant="ghost" size="icon-sm" aria-label="Log out of demo" onClick={() => setState((prev) => ({ ...prev, user: null }))}><LogOut size={15} /></Button></div>
        </div>
      </aside>
      <div className="dashboard-main">
        <div className="dashboard-mobile-bar"><Button variant="outline" size="icon" className="kk-button kk-button--outline" aria-label={mobileOpen ? "Close dashboard menu" : "Open dashboard menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}><Menu size={19} /></Button><span>{roleLabel}</span><Link to="/" aria-label="Home"><Home size={18} /></Link></div>
        <div className="dashboard-content">{children}</div>
      </div>
    </div>
  );
}

export function DashboardGreeting({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return <div className="dashboard-greeting"><div><span className="section-eyebrow">YOUR WORKSPACE</span><h1>{title}</h1><p>{subtitle}</p></div>{action && <div className="dashboard-greeting__action">{action}</div>}</div>;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><span className="empty-state__icon"><Search size={20} /></span><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function DemoNotice() {
  return <div className="demo-notice"><Sparkles size={15} /><span>Prototype preview — actions are saved only in this browser.</span></div>;
}