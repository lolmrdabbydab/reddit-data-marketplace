import React from "react";
import { Link } from "react-router";
import Navigation from "../components/Navigation";
import { Lock, Bot, Filter, Tag, BarChart2, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      <Navigation />

      {/* Hero Section */}
      <section className="w-full bg-[#0D0D0D] relative overflow-hidden" style={{ height: '360px' }}>
        <div className="absolute inset-0 bg-gradient-radial from-[#FF4500]/20 to-transparent"></div>
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl mb-4 text-white">
            Reddit Data <span className="text-[#FF4500]">Marketplace</span>
          </h1>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Access authentic, AI-filtered Reddit data with full anonymization.
            <br />
            Self-serve platform for businesses of any size.
          </p>
          <div className="flex gap-4">
            <Link
              to="/query-builder"
              className="px-6 py-3 bg-[#FF4500] text-white rounded-lg hover:bg-[#FF5722] transition-colors"
            >
              Start Building Dataset
            </Link>
            <button className="px-6 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-[#0D0D0D] transition-colors">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-3">
          <FeatureCard icon={<Lock className="w-8 h-8 text-[#FF4500]" />} title="Full Anonymization" description="PII replaced with typed placeholders for privacy compliance" />
          <FeatureCard icon={<Bot className="w-8 h-8 text-[#FF4500]" />} title="AI-Filtered Content" description="Removes AI-generated posts, keeps only authentic human content" />
          <FeatureCard icon={<Filter className="w-8 h-8 text-[#FF4500]" />} title="Advanced Filtering" description="Filter by demographics, subreddit, language, and engagement metrics" />
          <FeatureCard icon={<Tag className="w-8 h-8 text-[#FF4500]" />} title="Semantic Labeling" description="AI-powered tagging to classify content by your custom labels" />
          <FeatureCard icon={<BarChart2 className="w-8 h-8 text-[#FF4500]" />} title="Visual Preview" description="Charts and samples before download to refine your dataset" />
          <FeatureCard icon={<Zap className="w-8 h-8 text-[#FF4500]" />} title="Instant Export" description="Download as JSONL, CSV, Parquet, or pull via API" />
        </div>
      </section>

      {/* Pricing Strip */}
      <section id="pricing" className="w-full bg-[#FFF0EB] py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-3 gap-8">
            <PricingTier
              name="Starter"
              price="$99"
              features={["Up to 10K records", "Basic filtering", "CSV/JSON export", "Email delivery"]}
            />
            <PricingTier
              name="Professional"
              price="$499"
              features={["Up to 100K records", "Advanced filtering", "All export formats", "API access", "Priority support"]}
              highlighted
            />
            <PricingTier
              name="Enterprise"
              price="Custom"
              features={["Unlimited records", "Custom labeling", "Dedicated API", "SLA guarantee", "Volume discounts"]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl">
      <div className="mb-3">{icon}</div>
      <h3 className="mb-2">{title}</h3>
      <p className="text-[13px] text-gray-600">{description}</p>
    </div>
  );
}

function PricingTier({ name, price, features, highlighted }: { name: string; price: string; features: string[]; highlighted?: boolean }) {
  return (
    <div className={`bg-white p-6 rounded-xl ${highlighted ? 'ring-2 ring-[#FF4500]' : ''}`}>
      <h3 className="mb-2">{name}</h3>
      <div className="text-3xl mb-4 text-[#FF4500]">{price}</div>
      <ul className="space-y-2 mb-6">
        {features.map((feature, i) => (
          <li key={i} className="text-sm text-gray-600">• {feature}</li>
        ))}
      </ul>
      <Link
        to="/query-builder"
        className="block w-full px-4 py-2 bg-[#FF4500] text-white rounded-lg text-center hover:bg-[#FF5722] transition-colors"
      >
        Get Started
      </Link>
    </div>
  );
}
