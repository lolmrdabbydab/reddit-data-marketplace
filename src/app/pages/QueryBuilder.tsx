import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import Navigation from "../components/Navigation";
import { X, ChevronDown } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import worldData from "world-atlas/countries-110m.json";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";

// ── Static data ──────────────────────────────────────────────────────
const labelData = [
  { name: "Python", value: 35, color: "#3B82F6" },
  { name: "JavaScript", value: 30, color: "#10B981" },
  { name: "Java", value: 20, color: "#F59E0B" },
  { name: "C++", value: 15, color: "#EF4444" },
];

const ageData = [
  { name: "18-24", value: 24, color: "#8B5CF6" },
  { name: "25-34", value: 27, color: "#EC4899" },
  { name: "35-44", value: 26, color: "#F59E0B" },
  { name: "45+", value: 23, color: "#10B981" },
];

const genderData = [
  { name: "Male", value: 60, color: "#3B82F6" },
  { name: "Female", value: 35, color: "#EC4899" },
  { name: "Other", value: 5, color: "#8B5CF6" },
];

const subredditData = [
  { name: "r/programming", value: 320000 },
  { name: "r/webdev", value: 280000 },
  { name: "r/learnprogramming", value: 150000 },
  { name: "r/java", value: 97000 },
];

const languageBreakdown = [
  { language: "English", percentage: 85, color: "#3B82F6" },
  { language: "Spanish", percentage: 8, color: "#10B981" },
  { language: "German", percentage: 4, color: "#F59E0B" },
  { language: "French", percentage: 3, color: "#EF4444" },
];

const countryData: Record<string, number> = {
  USA: 45, GBR: 15, CAN: 10, DEU: 8, IND: 7, AUS: 5,
  FRA: 4, BRA: 3, NLD: 2, SWE: 1,
};

const iso3ToName: Record<string, string> = {
  USA: "United States", GBR: "United Kingdom", CAN: "Canada",
  DEU: "Germany", IND: "India", AUS: "Australia",
  FRA: "France", BRA: "Brazil", NLD: "Netherlands", SWE: "Sweden",
};


const popularDatasets = [
  { name: "Tech Discussions", subreddits: ["r/programming", "r/webdev", "r/technology"], records: "1.2M", price: "$1,200" },
  { name: "Gaming Community", subreddits: ["r/gaming", "r/pcgaming", "r/gamedev"], records: "890K", price: "$890" },
  { name: "Science Q&A", subreddits: ["r/science", "r/askscience", "r/biology"], records: "650K", price: "$650" },
  { name: "Finance Talk", subreddits: ["r/personalfinance", "r/investing", "r/stocks"], records: "540K", price: "$540" },
];

const sampleRows = [
  { user: "USERNAME_1", age: "AGE_28", gender: "M", language: "EN", country: "US", subreddit: "r/programming", type: "POST",    upvotes: 342, label: "Python",     labelColor: "blue",   postDate: "2026-05-15", content: "I've been working with Python for about three years now and I have to say the ecosystem has grown tremendously. Libraries like FastAPI and Pydantic have completely changed how I structure backend services. Anyone else finding that type hints are becoming essential rather than optional in larger codebases? I used to skip them but now I enforce them in every project I touch." },
  { user: "USERNAME_2", age: "AGE_34", gender: "F", language: "EN", country: "GB", subreddit: "r/webdev",      type: "COMMENT", upvotes: 567, label: "JavaScript", labelColor: "green",  postDate: "2026-05-18", content: "Totally agree with the original post. React's server components are a paradigm shift and honestly took me a while to wrap my head around. The mental model of separating server and client boundaries is powerful but the debugging experience still feels rough. I've been experimenting with Next.js 14 and the app router and while I appreciate the direction, the error messages are still cryptic half the time." },
  { user: "USERNAME_3", age: "AGE_25", gender: "M", language: "EN", country: "CA", subreddit: "r/java",        type: "POST",    upvotes: 128, label: "Java",        labelColor: "orange", postDate: "2026-05-20", content: "Hot take: Java in 2026 is actually pretty enjoyable if you're using virtual threads and the latest record types. The boilerplate complaints are increasingly outdated. Spring Boot 3 with GraalVM native image compiles to binaries that start in under 50ms. For enterprise workloads I'll take the JVM ecosystem over anything else. The tooling, profiling, and observability story is unmatched." },
  { user: "USERNAME_4", age: "AGE_42", gender: "M", language: "ES", country: "DE", subreddit: "r/learnprogramming", type: "COMMENT", upvotes: 891, label: "C++",  labelColor: "red",    postDate: "2026-05-22", content: "Cuando empecé a aprender C++ hace 15 años pensé que nunca lo dominaría. Ahora con C++23 el lenguaje se siente mucho más accesible. Los módulos resuelven el problema de los headers que siempre odié, y los ranges junto con los conceptos hacen que el código sea mucho más expresivo. Le diría a cualquier principiante que no se asuste, la curva de aprendizaje vale completamente la pena." },
  { user: "USERNAME_5", age: "AGE_31", gender: "F", language: "EN", country: "IN", subreddit: "r/coding",      type: "POST",    upvotes: 234, label: "Python",     labelColor: "blue",   postDate: "2026-05-24", content: "Built my first ML pipeline from scratch this month using Python, and the experience was both humbling and exciting. scikit-learn for the baseline models, then moved to PyTorch for the neural net experiments. Data cleaning took 70% of the total time which nobody warns you about upfront. The model itself was almost the easy part. Would really recommend anyone learning ML to spend serious time with pandas and data wrangling before touching any framework." },
];

type RowData = typeof sampleRows[0];

// ── Map helpers ──────────────────────────────────────────────────────
function getCountryIso3(numericId: string): string {
  const map: Record<string, string> = {
    "840": "USA", "826": "GBR", "124": "CAN", "276": "DEU",
    "356": "IND", "036": "AUS", "250": "FRA", "076": "BRA",
    "528": "NLD", "752": "SWE",
  };
  return map[numericId] ?? "";
}

function getColor(value: number): string {
  if (value >= 40) return "#FF4500";
  if (value >= 20) return "#FF6A33";
  if (value >= 10) return "#FF8C66";
  if (value >= 5)  return "#FFAF99";
  if (value >= 1)  return "#FFD1C2";
  return "#E5E7EB";
}

// ── Main component ───────────────────────────────────────────────────
export default function QueryBuilder() {
  const [queryState, setQueryState] = useState<"idle" | "loading" | "done">("idle");
  const [labels, setLabels] = useState<string[]>(["Python", "JavaScript", "Java", "C++"]);
  const [newLabel, setNewLabel] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["English", "Spanish"]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>(["United States", "United Kingdom", "Canada", "Germany", "India"]);
  const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

  const handleRunQuery = () => {
    setQueryState("loading");
    setTimeout(() => setQueryState("done"), 3000);
  };

  const addLabel = () => {
    if (newLabel.trim() && !labels.includes(newLabel.trim())) {
      setLabels([...labels, newLabel.trim()]);
      setNewLabel("");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      <Navigation />

      {/* Step Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="container mx-auto flex items-center gap-4">
          <Step number={1} label="Search & View" active />
          <span className="text-gray-300 text-lg">→</span>
          <Step number={2} label="Download" active={queryState === "done"} />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-[300px_1fr] gap-6">

          {/* Sidebar */}
          <div className="space-y-4">

            {/* Post */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="mb-4">Post</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Post Type</label>
                  <select className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm">
                    <option>All Types</option>
                    <option>Text Posts</option>
                    <option>Link Posts</option>
                    <option>Comments</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-2">Post Date</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" defaultValue="2026-05-01" className="px-2 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                    <input type="date" defaultValue="2026-05-29" className="px-2 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">From → To</p>
                </div>
                <div>
                  <label className="block text-sm mb-2">Min Upvotes</label>
                  <input type="number" defaultValue="100" className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Languages</label>
                  <MultiSelect
                    options={["All", "English", "French", "German", "Spanish", "Portuguese", "Other"]}
                    selected={selectedLanguages}
                    onChange={setSelectedLanguages}
                    placeholder="Select languages..."
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-200" />

            {/* Subreddit */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="mb-4">Subreddit</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Name (r/)</label>
                  <input type="text" placeholder="e.g. programming" className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Topic</label>
                  <input type="text" defaultValue="programming" className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Min Followers</label>
                  <input type="number" defaultValue="50000" className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Keyword</label>
                  <input type="text" defaultValue="programming, coding, developer" className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-200" />

            {/* User */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="mb-4">User</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Gender</label>
                  <div className="space-y-2">
                    {["All Genders", "Male", "Female"].map((g) => (
                      <label key={g} className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked={g === "All Genders"} className="rounded" />
                        <span className="text-sm">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2">Age Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="number" placeholder="Min" defaultValue="25" className="px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                    <input type="number" placeholder="Max" defaultValue="45" className="px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2">Country of Origin</label>
                  <MultiSelect
                    options={["United States", "United Kingdom", "Canada", "Germany", "India", "Australia", "France", "Brazil", "Other"]}
                    selected={selectedCountries}
                    onChange={setSelectedCountries}
                    placeholder="All countries..."
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-200" />

            {/* Label Taxonomy */}
            <div className="bg-white rounded-xl p-5">
              <h3 className="mb-4">Label Taxonomy</h3>
              <div>
                <label className="block text-sm mb-2">Custom Labels</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {labels.map(label => (
                    <span key={label} className="px-2 py-1 bg-[#FF4500] text-white rounded text-xs flex items-center gap-1">
                      {label}
                      <button onClick={() => setLabels(labels.filter(l => l !== label))}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addLabel()}
                  placeholder="Add label..."
                  className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm mb-2"
                />
                <p className="text-xs text-gray-500">AI will tag posts matching these topics</p>
              </div>
            </div>

            <button
              onClick={handleRunQuery}
              className="w-full px-6 py-3 bg-[#FF4500] text-white rounded-lg hover:bg-[#FF5722] transition-colors"
            >
              Run Query →
            </button>
            <p className="text-xs text-center text-gray-500">Estimated: ~847,000 records</p>
          </div>

          {/* Right Panel */}
          <div>
            {queryState === "idle"    && <PopularDatasetsPanel onQuickPreview={handleRunQuery} />}
            {queryState === "loading" && <LoadingPanel />}
            {queryState === "done"    && <ResultsPanel rows={sampleRows} onRowClick={setSelectedRow} />}
          </div>
        </div>
      </div>

      {/* JSON Row Modal */}
      <Dialog open={selectedRow !== null} onOpenChange={(open) => !open && setSelectedRow(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Row Data — {selectedRow?.user}</DialogTitle>
          </DialogHeader>
          <pre className="bg-[#F3F3F5] rounded-lg p-4 text-xs font-mono overflow-auto max-h-96">
            {JSON.stringify(selectedRow, null, 2)}
          </pre>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ── MultiSelect ──────────────────────────────────────────────────────
function MultiSelect({ options, selected, onChange, placeholder }: {
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggle = (option: string) => {
    onChange(selected.includes(option) ? selected.filter(v => v !== option) : [...selected, option]);
  };

  const label = selected.length === 0 ? placeholder : selected.join(", ");

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-3 py-2 bg-[#F3F3F5] rounded-lg text-sm text-left flex items-center justify-between gap-2"
      >
        <span className={`truncate ${selected.length === 0 ? "text-gray-400" : ""}`}>{label}</span>
        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
      </button>
      {open && (
        <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {options.map(option => (
            <label key={option} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggle(option)}
                className="rounded"
              />
              <span className="text-sm">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Step ─────────────────────────────────────────────────────────────
function Step({ number, label, active }: { number: number; label: string; active?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${active ? "bg-[#FF4500] text-white" : "bg-gray-200 text-gray-600"}`}>
        {number}
      </div>
      <span className={`text-sm ${active ? "font-medium" : "text-gray-500"}`}>{label}</span>
    </div>
  );
}

// ── Popular Datasets Panel ───────────────────────────────────────────
function PopularDatasetsPanel({ onQuickPreview }: { onQuickPreview: () => void }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-1">Popular Datasets</h3>
        <p className="text-sm text-gray-500">Ready-to-use curated datasets. Configure filters on the left and run a query to build your own.</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {popularDatasets.map((ds) => (
          <div key={ds.name} className="bg-white rounded-xl p-5 flex flex-col gap-3">
            <div>
              <h4 className="font-medium mb-2">{ds.name}</h4>
              <div className="flex flex-wrap gap-1">
                {ds.subreddits.map(s => (
                  <span key={s} className="px-2 py-0.5 bg-[#F3F3F5] text-gray-600 rounded text-xs">{s}</span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Records</p>
                <p className="font-medium text-sm">{ds.records}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Price</p>
                <p className="font-medium text-sm text-[#FF4500]">{ds.price}</p>
              </div>
            </div>
            <button
              onClick={onQuickPreview}
              className="w-full px-4 py-2 border border-[#FF4500] text-[#FF4500] rounded-lg text-sm hover:bg-[#FFF0EB] transition-colors"
            >
              Quick Preview
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Loading Panel ────────────────────────────────────────────────────
function LoadingPanel() {
  return (
    <div className="bg-white rounded-xl flex flex-col items-center justify-center text-center p-12" style={{ minHeight: "400px" }}>
      <div className="mb-6">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-[#FF4500] rounded-full animate-spin mx-auto"></div>
      </div>
      <h3 className="mb-2">Processing Your Query</h3>
      <p className="text-gray-600 mb-6 text-sm">This may take a few moments...</p>
      <div className="w-full max-w-xs h-2 bg-gray-200 rounded-full overflow-hidden mb-8">
        <div className="h-full bg-[#FF4500] animate-pulse" style={{ width: "60%" }}></div>
      </div>
      <div className="text-sm text-gray-500 space-y-1 text-left">
        <p>✓ Fetching posts from Reddit</p>
        <p>✓ Anonymizing PII data</p>
        <p className="text-[#FF4500]">→ Running AI filter...</p>
        <p className="text-gray-400">• Applying semantic labels</p>
        <p className="text-gray-400">• Generating visualizations</p>
      </div>
    </div>
  );
}

// ── Results Panel ────────────────────────────────────────────────────
function ResultsPanel({ rows, onRowClick }: { rows: RowData[]; onRowClick: (row: RowData) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>Query Results</h2>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">AI Filtered</span>
          <span className="px-3 py-1 bg-[#FFF0EB] text-[#FF4500] rounded-full text-sm">847,234 records</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Total Records" value="847,234" />
        <StatCard label="Labels Applied" value="4" />
        <StatCard label="Subreddits" value="247" />
        <StatCard label="Estimated Cost" value="$847.23" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Label Distribution</h3>
            <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs">Skew Warning</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={labelData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {labelData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Age Distribution</h3>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Balanced</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={ageData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {ageData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6">
          <h3 className="mb-4">Gender Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {genderData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-6">
          <h3 className="mb-4">Top Subreddits</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={subredditData} layout="vertical">
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip />
              <Bar dataKey="value" fill="#FF4500" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6">
        <h3 className="mb-4">Language Breakdown</h3>
        <div className="space-y-3">
          {languageBreakdown.map((lang) => (
            <div key={lang.language}>
              <div className="flex justify-between text-sm mb-1">
                <span>{lang.language}</span>
                <span className="text-gray-600">{lang.percentage}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Country of Origin</h3>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Low</span>
            {["#FFD1C2", "#FFAF99", "#FF8C66", "#FF6A33", "#FF4500"].map(c => (
              <div key={c} className="w-5 h-3 rounded" style={{ backgroundColor: c }} />
            ))}
            <span>High</span>
          </div>
        </div>
        <ComposableMap projectionConfig={{ scale: 140 }} style={{ width: "100%", height: "340px" }}>
          <ZoomableGroup center={[0, 20]}>
            <Geographies geography={worldData as any}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const iso3 = getCountryIso3(geo.id);
                  const value = countryData[iso3] ?? 0;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      data-tooltip-id="map-tooltip"
                      data-tooltip-content={iso3 ? `${iso3ToName[iso3] ?? iso3}: ${value}%` : undefined}
                      style={{
                        default: { fill: getColor(value), stroke: "#fff", strokeWidth: 0.4, outline: "none" },
                        hover:   { fill: "#FF4500", stroke: "#fff", strokeWidth: 0.4, outline: "none" },
                        pressed: { fill: "#CC3700", outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
        <ReactTooltip id="map-tooltip" />
        <div className="mt-4 flex flex-wrap gap-3">
          {Object.entries(countryData).sort((a, b) => b[1] - a[1]).map(([iso, pct]) => (
            <div key={iso} className="flex items-center gap-1.5 text-sm">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: getColor(pct) }} />
              <span>{iso3ToName[iso]}</span>
              <span className="text-gray-500">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Sample Data Preview</h3>
          <p className="text-xs text-gray-400">Click any row to view JSON</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3">User</th>
                <th className="text-left py-2 px-3">Age</th>
                <th className="text-left py-2 px-3">Gender</th>
                <th className="text-left py-2 px-3">Language</th>
                <th className="text-left py-2 px-3">Country</th>
                <th className="text-left py-2 px-3">Subreddit</th>
                <th className="text-left py-2 px-3">Type</th>
                <th className="text-left py-2 px-3">Upvotes</th>
                <th className="text-left py-2 px-3">Labels</th>
                <th className="text-left py-2 px-3">Post Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <SampleRow key={row.user} row={row} onClick={() => onRowClick(row)} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="mb-1">Ready to Download</h3>
            <p className="text-sm text-gray-600">847,234 records • Anonymized & AI-filtered</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Total Price</p>
              <p className="text-2xl text-[#FF4500]">$847.23</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">API Pull</button>
              <Link to="/checkout" className="px-6 py-2 bg-[#FF4500] text-white rounded-lg hover:bg-[#FF5722] transition-colors text-sm">
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── StatCard ─────────────────────────────────────────────────────────
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl p-4">
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl">{value}</p>
    </div>
  );
}

// ── SampleRow ────────────────────────────────────────────────────────
const labelColors: Record<string, string> = {
  blue:   "bg-blue-100 text-blue-700",
  green:  "bg-green-100 text-green-700",
  orange: "bg-orange-100 text-orange-700",
  red:    "bg-red-100 text-red-700",
};

function SampleRow({ row, onClick }: { row: RowData; onClick: () => void }) {
  return (
    <tr
      className="border-b border-gray-100 hover:bg-[#FFF8F5] cursor-pointer transition-colors"
      onClick={onClick}
    >
      <td className="py-2 px-3"><code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{row.user}</code></td>
      <td className="py-2 px-3"><code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{row.age}</code></td>
      <td className="py-2 px-3">{row.gender}</td>
      <td className="py-2 px-3">{row.language}</td>
      <td className="py-2 px-3">{row.country}</td>
      <td className="py-2 px-3">{row.subreddit}</td>
      <td className="py-2 px-3">
        <span className={`px-2 py-1 rounded text-xs font-mono ${row.type === "POST" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
          {row.type}
        </span>
      </td>
      <td className="py-2 px-3">{row.upvotes}</td>
      <td className="py-2 px-3">
        <span className={`px-2 py-1 rounded text-xs ${labelColors[row.labelColor]}`}>{row.label}</span>
      </td>
      <td className="py-2 px-3 text-gray-600">{row.postDate}</td>
    </tr>
  );
}
