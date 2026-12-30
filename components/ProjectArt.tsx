import {
  BrainCircuit,
  ShieldCheck,
  Camera,
  ReceiptText,
  Workflow,
  Activity,
  Database,
  ScanSearch,
  FileCheck2,
  ChartNoAxesCombined,
  Clock3,
  BookOpen,
  Layers,
  KeyRound,
  Check,
  Cpu,
  FileText,
  Network,
  UserRoundCheck,
  LockKeyhole,
  ListFilter,
  ChartPie,
  ClipboardList,
  ScanLine,
} from "lucide-react";
const art = {
  cordonplane: [ShieldCheck, KeyRound, LockKeyhole, UserRoundCheck, FileCheck2],
  researchforge: [
    Workflow,
    ScanSearch,
    BookOpen,
    ChartNoAxesCombined,
    FileText,
  ],
  "smart-expense-tracker": [ReceiptText, ListFilter, Database, Check, ChartPie],
  "campus-surveillance": [Camera, ScanLine, Clock3, Layers, UserRoundCheck],
  "pediatric-stroke": [BrainCircuit, Layers, ScanSearch, Cpu, Network],
  "disease-prediction": [
    Activity,
    ClipboardList,
    Database,
    Network,
    ChartNoAxesCombined,
  ],
};
export default function ProjectArt({ slug }: { slug: string }) {
  const [Icon, ...nodes] = art[slug as keyof typeof art];
  return (
    <div className={"art " + slug} aria-hidden="true">
      <svg viewBox="0 0 480 174" className="wires" fill="none">
        <g stroke="currentColor" strokeWidth="1.2" opacity=".62">
          <path
            d="M0 87H240H480M0 82H102Q120 82 137 62L162 37H319L344 62Q360 82 381 82H480"
            opacity=".38"
          />
          <path d="M0 42H126C173 42 170 87 222 87H258C310 87 307 42 354 42H480M0 132H126C173 132 170 87 222 87H258C310 87 307 132 354 132H480" />
          <circle cx="240" cy="87" r="74" strokeDasharray="2 6" />
          <circle cx="240" cy="87" r="62" />
        </g>
        <path
          className="signal"
          d="M0 42H126C173 42 170 87 222 87H258C310 87 307 132 354 132H480"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="10 95"
        />
      </svg>
      <div className="artInner">
        <Icon className="artMain" strokeWidth={1.45} />
        {nodes.map((Node, i) => (
          <Node key={i} className={"sat sat" + i} strokeWidth={1.6} />
        ))}
      </div>
    </div>
  );
}
