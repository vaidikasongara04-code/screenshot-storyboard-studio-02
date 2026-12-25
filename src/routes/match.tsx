import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, CalendarDays, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { DemoNotice, Eyebrow, SiteShell } from "@/components/marketplace";
import { createDemoId, formatRupees, useDemoStore } from "@/lib/demo-store";
import { rankOpportunities } from "@/lib/matching";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/match")({
  component: MatchPage,
  head: () => ({ meta: routeMeta("KritiMatch skill recommendations | KaushalKriti", "See which flexible work opportunities best match your skills and interests.") }),
});

function MatchPage() {
  const { state, setState } = useDemoStore();
  const [skillsText, setSkillsText] = useState(state.profile.skills.join(", "));
  const [saved, setSaved] = useState(false);
  const skills = useMemo(() => skillsText.split(",").map((skill) => skill.trim()).filter(Boolean), [skillsText]);
  const matches = useMemo(() => rankOpportunities(skills, state.works), [skills, state.works]);
  const makerName = state.user?.name ?? state.profile.name;

  function saveSkills() {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, skills } }));
    setSaved(true);
  }

  function apply(workId: string) {
    const work = state.works.find((item) => item.id === workId);
    if (!work || state.applications.some((application) => application.workId === workId && application.makerName === makerName)) return;
    setState((prev) => ({ ...prev, applications: [...prev.applications, { id: createDemoId("application"), workId, makerName, proposal: `My ${skills.join(", ")} skills feel like a good fit for this project.`, status: "Pending" }] }));
  }

  return (
    <SiteShell active="match">
      <section className="match-page-hero"><div className="page-width match-page-hero__inner"><Eyebrow icon={<Sparkles size={14} />}>Skill-based recommendations</Eyebrow><h1>A good opportunity<br /><em>starts with your skills.</em></h1><p>KritiMatch looks at your skills and the work people are asking for, then surfaces the projects that fit best.</p><div className="match-demo-note"><BadgeCheck size={17} /> Keyword matching runs right here in your browser. No AI or external service.</div></div></section>
      <section className="match-workspace page-width"><div className="skills-panel"><div className="skills-panel__heading"><span className="match-spark-icon"><Sparkles size={18} /></span><div><span className="section-eyebrow">Your maker profile</span><h2>What do you love doing?</h2></div></div><p>Add skills separated by commas. KritiMatch will compare them with each project’s needs.</p><label htmlFor="maker-skills">Your skills</label><textarea id="maker-skills" rows={4} value={skillsText} onChange={(event) => { setSkillsText(event.target.value); setSaved(false); }} placeholder="Knitting, crochet, painting…" /><div className="skills-pills">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><Button className="kk-button kk-button--primary" onClick={saveSkills}>Save my skills <ArrowRight size={15} /></Button>{saved && <p className="form-feedback form-feedback--success" role="status">Your skills have been saved to this browser demo.</p>}<div className="skills-tip"><Sparkles size={15} /><span><strong>Tip:</strong> Specific skills help you find work that feels like a natural fit.</span></div></div>
        <div className="matches-column"><div className="matches-heading"><div><span className="section-eyebrow">A thoughtful place to start</span><h2>Opportunities for you</h2></div><span className="match-count">{matches.length} matches</span></div>{matches.length ? <div className="match-cards">{matches.map(({ work, matchPercent, matchingSkills }) => {
          const applied = state.applications.some((application) => application.workId === work.id && application.makerName === makerName);
          return <article className="match-card" key={work.id}><div className="match-card__top"><span className="match-card__icon"><BriefcaseBusiness size={18} /></span><div className="match-card__score"><strong>{matchPercent}%</strong><span>match</span></div></div><h3>{work.title}</h3><p>{work.description}</p><div className="match-meter"><span style={{ width: `${matchPercent}%` }} /></div><div className="match-tags match-tags--card">{matchingSkills.map((skill) => <span key={skill}><BadgeCheck size={12} />{skill}</span>)}</div><div className="match-card__details"><span>{formatRupees(work.budget)}</span><span><CalendarDays size={14} /> Due {new Date(work.deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</span></div><Button className="kk-button kk-button--primary match-apply" disabled={applied} onClick={() => apply(work.id)}>{applied ? "Application sent" : "Apply to this project"}{!applied && <ArrowRight size={15} />}</Button></article>;
        })}</div> : <div className="empty-match"><Sparkles size={21} /><h3>No matching projects yet</h3><p>Add another skill or check back as new work is posted.</p></div>}</div></section>
      <section className="match-how page-width"><span className="section-eyebrow">Simple by design</span><div className="match-how__row"><h2>Not magic.<br /><em>Just a better starting point.</em></h2><p>KritiMatch checks your skills against project keywords and required skills. It’s a helpful demo recommendation — you always choose what feels right for you.</p></div></section>
      <div className="page-width"><DemoNotice /></div>
    </SiteShell>
  );
}