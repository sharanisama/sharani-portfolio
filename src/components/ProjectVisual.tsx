import { Activity, CalendarDays, Cloud, DollarSign, ShieldCheck } from "lucide-react";

export function ProjectVisual({ type, large = false }: { type: "booking" | "cloud" | "fraud"; large?: boolean }) {
  return (
    <div className={`project-visual ${type} ${large ? "large" : ""}`} aria-hidden="true">
      <div className="laptop">
        <div className="screen">
          {type === "booking" && <><div className="mock-sidebar"><b>MedBook</b><span>Dashboard</span><span>Appointments</span><span>Patients</span></div><div className="mock-main"><div className="mock-title">Appointments</div><div className="stat-row"><span><CalendarDays />24 today</span><span><Activity />128 total</span></div><div className="calendar-grid">{Array.from({length: 21}).map((_,i)=><i key={i} />)}</div></div></>}
          {type === "cloud" && <><div className="chart-head"><Cloud /> Cloud usage forecast</div><div className="bar-chart">{[38,55,48,70,62,84,78].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div><div className="chart-line" /></>}
          {type === "fraud" && <><div className="risk"><ShieldCheck /><strong>Fraud risk</strong><b>98</b><span>review score</span></div><div className="fraud-list"><span><DollarSign /> Transaction signals</span><i>Location mismatch</i><i>Velocity anomaly</i><i>Device change</i></div></>}
        </div>
        <div className="laptop-base" />
      </div>
    </div>
  );
}
