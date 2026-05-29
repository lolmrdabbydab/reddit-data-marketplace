import { Link } from "react-router";
import Navigation from "../components/Navigation";
import { ArrowLeft } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { Tooltip as ReactTooltip } from "react-tooltip";

const labelData = [
  { name: "Python", value: 35, color: "#3B82F6" },
  { name: "JavaScript", value: 30, color: "#10B981" },
  { name: "Java", value: 20, color: "#F59E0B" },
  { name: "C++", value: 15, color: "#EF4444" },
];

const ageData = [
  { name: "18-24", value: 25, color: "#8B5CF6" },
  { name: "25-34", value: 40, color: "#EC4899" },
  { name: "35-44", value: 20, color: "#F59E0B" },
  { name: "45+", value: 15, color: "#10B981" },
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

const languageData = [
  { language: "English", percentage: 85, color: "#3B82F6" },
  { language: "Spanish", percentage: 8, color: "#10B981" },
  { language: "German", percentage: 4, color: "#F59E0B" },
  { language: "French", percentage: 3, color: "#EF4444" },
];

const countryData: Record<string, number> = {
  USA: 45, GBR: 15, CAN: 10, DEU: 8, IND: 7, AUS: 5,
  FRA: 4, BRA: 3, NLD: 2, SWE: 1,
};

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const iso3ToName: Record<string, string> = {
  USA: "United States", GBR: "United Kingdom", CAN: "Canada",
  DEU: "Germany", IND: "India", AUS: "Australia",
  FRA: "France", BRA: "Brazil", NLD: "Netherlands", SWE: "Sweden",
};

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

export default function Results() {
  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      <Navigation />

      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/query-builder" className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h2>Query Results</h2>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">AI Filtered</span>
            <span className="px-3 py-1 bg-[#FFF0EB] text-[#FF4500] rounded-full text-sm">847,234 records</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-3">
          <StatCard label="Total Records" value="847,234" />
          <StatCard label="Labels Applied" value="4" />
          <StatCard label="Subreddits" value="247" />
          <StatCard label="Estimated Cost" value="$847.23" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-2 gap-6">
          {/* Label Distribution */}
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Label Distribution</h3>
              <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-xs">Skew Warning</span>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={labelData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {labelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Age Distribution */}
          <div className="bg-white rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Age Distribution</h3>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Balanced</span>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={ageData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {ageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-2 gap-6">
          {/* Gender Distribution */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="mb-4">Gender Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Top Subreddits */}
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

        {/* Language Bar */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="mb-4">Language Breakdown</h3>
          <div className="space-y-3">
            {languageData.map((lang) => (
              <div key={lang.language}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{lang.language}</span>
                  <span className="text-gray-600">{lang.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Choropleth Map */}
        <div className="bg-white rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3>Country of Origin</h3>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Low</span>
              {["#FFD1C2","#FFAF99","#FF8C66","#FF6A33","#FF4500"].map(c => (
                <div key={c} className="w-5 h-3 rounded" style={{ backgroundColor: c }}></div>
              ))}
              <span>High</span>
            </div>
          </div>
          <ComposableMap projectionConfig={{ scale: 140 }} style={{ width: "100%", height: "340px" }}>
            <ZoomableGroup center={[0, 20]}>
              <Geographies geography={GEO_URL}>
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
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: getColor(pct) }}></div>
                <span>{iso3ToName[iso]}</span>
                <span className="text-gray-500">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Table */}
        <div className="bg-white rounded-xl p-6">
          <h3 className="mb-4">Sample Data Preview</h3>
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
                  <th className="text-left py-2 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                <SampleRow user="USERNAME_1" age="AGE_28" gender="M" lang="EN" country="US" subreddit="r/programming" type="POST" upvotes={342} label="Python" labelColor="blue" timestamp="2026-05-15" />
                <SampleRow user="USERNAME_2" age="AGE_34" gender="F" lang="EN" country="GB" subreddit="r/webdev" type="COMMENT" upvotes={567} label="JavaScript" labelColor="green" timestamp="2026-05-18" />
                <SampleRow user="USERNAME_3" age="AGE_25" gender="M" lang="EN" country="CA" subreddit="r/java" type="POST" upvotes={128} label="Java" labelColor="orange" timestamp="2026-05-20" />
                <SampleRow user="USERNAME_4" age="AGE_42" gender="M" lang="ES" country="DE" subreddit="r/learnprogramming" type="COMMENT" upvotes={891} label="C++" labelColor="red" timestamp="2026-05-22" />
                <SampleRow user="USERNAME_5" age="AGE_31" gender="F" lang="EN" country="IN" subreddit="r/coding" type="POST" upvotes={234} label="Python" labelColor="blue" timestamp="2026-05-24" />
              </tbody>
            </table>
          </div>
        </div>

        {/* Download Bar */}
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
                <Link
                  to="/query-builder"
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Refine Filters
                </Link>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  API Pull
                </button>
                <Link
                  to="/checkout"
                  className="px-6 py-2 bg-[#FF4500] text-white rounded-lg hover:bg-[#FF5722] transition-colors"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl p-4">
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl">{value}</p>
    </div>
  );
}

function SampleRow({ user, age, gender, lang, country, subreddit, type, upvotes, label, labelColor, timestamp }: any) {
  const labelColors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <tr className="border-b border-gray-100">
      <td className="py-2 px-3"><code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{user}</code></td>
      <td className="py-2 px-3"><code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{age}</code></td>
      <td className="py-2 px-3">{gender}</td>
      <td className="py-2 px-3">{lang}</td>
      <td className="py-2 px-3">{country}</td>
      <td className="py-2 px-3">{subreddit}</td>
      <td className="py-2 px-3">
        <span className={`px-2 py-1 rounded text-xs font-mono ${type === "POST" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>{type}</span>
      </td>
      <td className="py-2 px-3">{upvotes}</td>
      <td className="py-2 px-3">
        <span className={`px-2 py-1 rounded text-xs ${labelColors[labelColor as keyof typeof labelColors]}`}>
          {label}
        </span>
      </td>
      <td className="py-2 px-3 text-gray-600">{timestamp}</td>
    </tr>
  );
}
