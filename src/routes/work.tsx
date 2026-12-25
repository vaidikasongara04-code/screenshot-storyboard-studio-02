import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, CalendarDays, MapPin, Plus, Send, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { DemoNotice, EmptyState, Eyebrow, SiteShell } from "@/components/marketplace";
import { createDemoId, formatRupees, useDemoStore, type WorkOpportunity } from "@/lib/demo-store";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => ({ meta: routeMeta("Find flexible work | KaushalKriti", "Discover small paid projects and share your skills with customers looking for handmade work.") }),
});

function WorkCard({ work }: { work: WorkOpportunity }) {
  const { state, setState } = useDemoStore();
  const [open, setOpen] = useState(false);
  const [proposal, setProposal] = useState("");
  const [feedback, setFeedback] = useState("");
  const makerName = state.user?.name ?? state.profile.name;
  const existing = state.applications.find((application) => application.workId === work.id && application.makerName === makerName);

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (proposal.trim().length < 8) {
      setFeedback("Add a few words about how you’d approach this work.");
      return;
    }
    setState((prev) => ({ ...prev, applications: [...prev.applications, { id: createDemoId("application"), workId: work.id, makerName, proposal: proposal.trim(), status: "Pending" }] }));
    setFeedback("Your application is in. The customer can review it in their demo space.");
    setOpen(false);
  }

  return (
    <article className="work-card">
      <div className="work-card__top"><span className="work-card__icon"><BriefcaseBusiness size={19} /></span><span className="work-open"><i /> {work.status}</span></div>
      <div className="work-card__heading"><div><h2>{work.title}</h2><div className="work-card__skills">{work.requiredSkills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><strong className="work-card__budget">{formatRupees(work.budget)}<small>project budget</small></strong></div>
      <p className="work-card__description">{work.description}</p>
      <div className="work-card__meta"><span><CalendarDays size={15} /> Due {new Date(work.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span><span><MapPin size={15} /> {work.location}</span><span>Posted by {work.customer}</span></div>
      {feedback && <p className={`form-feedback${existing ? " form-feedback--success" : ""}`} role="status">{feedback}</p>}
      {open && <form className="inline-apply-form" onSubmit={apply}><label htmlFor={`proposal-${work.id}`}>A short note to the customer</label><textarea id={`proposal-${work.id}`} value={proposal} onChange={(event) => setProposal(event.target.value)} placeholder="Share why this project feels like a good fit…" rows={3} /><div className="inline-apply-form__actions"><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" className="kk-button kk-button--primary">Send application <Send size={14} /></Button></div></form>}
      <div className="work-card__footer"><span><Sparkles size={14} /> A small project can be a lovely start.</span>{existing ? <span className="application-sent">Application {existing.status.toLowerCase()}</span> : <Button className="kk-button kk-button--primary" onClick={() => setOpen(true)}>Apply now <ArrowRight size={15} /></Button>}</div>
    </article>
  );
}

function WorkPage() {
  const { state, setState } = useDemoStore();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const works = state.works.filter((work) => work.status === "Open" && `${work.title} ${work.requiredSkills.join(" ")} ${work.description}`.toLowerCase().includes(search.toLowerCase().trim()));

  function postWork(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const skillText = String(formData.get("skills") ?? "");
    const budget = Number(formData.get("budget"));
    const deadline = String(formData.get("deadline") ?? "");
    const description = String(formData.get("description") ?? "").trim();
    if (!title || !description || !deadline || !Number.isFinite(budget) || budget <= 0) return;
    const work: WorkOpportunity = {
      id: createDemoId("work"), title, requiredSkills: skillText.split(",").map((skill) => skill.trim()).filter(Boolean), budget, deadline, description,
      customer: state.user?.name ?? "You", location: "India · Flexible", status: "Open",
    };
    setState((prev) => ({ ...prev, works: [work, ...prev.works] }));
    setNotice("Your work request is now visible in this browser demo.");
    setShowForm(false);
    event.currentTarget.reset();
  }

  return (
    <SiteShell active="work">
      <section className="page-hero page-width page-hero--work"><Eyebrow icon={<BriefcaseBusiness size={14} />}>A good fit for your hands and your day</Eyebrow><h1>Find work that <em>fits your life.</em></h1><p>Small, meaningful projects from people looking for the care and skill you bring.</p><div className="page-hero__actions"><Button className="kk-button kk-button--primary" onClick={() => setShowForm((open) => !open)}><Plus size={16} /> Post a work request</Button><Button asChild variant="outline" className="kk-button kk-button--outline"><Link to="/match">Try KritiMatch <Sparkles size={15} /></Link></Button></div></section>
      <section className="work-list-section page-width">
        <div className="work-list-heading"><div><span className="section-eyebrow">Open opportunities</span><h2>Projects looking for your touch</h2></div><label className="work-search"><span className="sr-only">Search work opportunities</span><input aria-label="Search work opportunities" placeholder="Search by skill or project" value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>
        {notice && <p className="form-feedback form-feedback--success" role="status">{notice}</p>}
        {showForm && <form className="post-work-form" onSubmit={postWork}><div className="post-work-form__heading"><div><span className="section-eyebrow">Share an opportunity</span><h2>What would you love help with?</h2></div><Button type="button" variant="ghost" size="icon" aria-label="Close request form" onClick={() => setShowForm(false)}>×</Button></div><div className="form-grid"><label>Project title<input name="title" required placeholder="e.g. 12 embroidered napkins" /></label><label>Skills needed<input name="skills" placeholder="Embroidery, stitching" /></label><label>Budget (₹)<input name="budget" type="number" min="1" required placeholder="2500" /></label><label>Deadline<input name="deadline" type="date" required /></label><label className="form-grid__full">A few details<textarea name="description" required minLength={10} rows={3} placeholder="Tell makers what you have in mind…" /></label></div><Button type="submit" className="kk-button kk-button--primary">Post this request <ArrowRight size={15} /></Button><p className="form-hint">This is a local demo. Your sample request stays in this browser only.</p></form>}
        <div className="work-list">{works.map((work) => <WorkCard key={work.id} work={work} />)}</div>
        {!works.length && <EmptyState title="No open projects found" description="Try a different search, or post a new work request." action={<Button className="kk-button kk-button--primary" onClick={() => setShowForm(true)}>Post a request <Plus size={15} /></Button>} />}
        <DemoNotice />
      </section>
    </SiteShell>
  );
}

import { Link } from "@tanstack/react-router";