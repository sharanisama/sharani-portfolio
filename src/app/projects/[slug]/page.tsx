import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Layers3, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { ProjectVisual } from "@/components/ProjectVisual";
import { projects } from "@/content/site";

export function generateStaticParams() { return projects.map(({slug})=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{ const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p)return {}; return {title:p.title,description:p.short,alternates:{canonical:`/projects/${p.slug}/`},openGraph:{title:p.title,description:p.short,url:`/projects/${p.slug}/`}}; }

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const project=projects.find(p=>p.slug===slug); if(!project) notFound();
  return <main id="main" className="case-study"><div className="container"><Link className="back-link" href="/#projects"><ArrowLeft size={17}/> Back to projects</Link><section className="case-hero"><div><span className="badge">{project.category} project</span><h1>{project.title}</h1><p>{project.overview}</p><div className="pills">{project.technologies.map(t=><span key={t}>{t}</span>)}</div></div><ProjectVisual type={project.accent} large/></section><section className="case-grid"><article><Target/><div><span className="kicker">Context</span><h2>The problem</h2><p>{project.problem}</p></div></article><article><Lightbulb/><div><span className="kicker">Solution</span><h2>The approach</h2><p>{project.short}</p></div></article></section><section className="case-details"><div><span className="kicker">Implementation</span><h2>How the solution is structured</h2><ol>{project.approach.map((a,i)=><li key={a}><span>{i+1}</span>{a}</li>)}</ol></div><div className="architecture"><Layers3/><h3>Technical architecture</h3><div className="arch-flow"><span>Interface</span><i/><span>Application logic</span><i/><span>Data layer</span></div><p>A layered structure keeps user interactions, business rules and data operations distinct and easier to maintain.</p></div></section><section className="outcomes"><span className="kicker">Project outcomes</span><h2>What this work demonstrates</h2><div>{project.outcomes.map(o=><article key={o}><CheckCircle2/><h3>{o}</h3></article>)}</div><p className="disclosure"><ShieldCheck/> This case study describes portfolio and academic work only. No unverified performance metrics, production deployment, public repository or live demo is claimed.</p></section></div></main>;
}
