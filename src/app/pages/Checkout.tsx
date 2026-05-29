import { useState } from "react";
import Navigation from "../components/Navigation";
import { Check } from "lucide-react";

export default function Checkout() {
  const [selectedFormat, setSelectedFormat] = useState("jsonl");
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      <Navigation />

      <div className="container mx-auto p-6 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 56px)' }}>
        <div className="w-full max-w-2xl space-y-6">
          <div className="text-center mb-8">
            <h2 className="mb-2">Complete Your Order</h2>
            <p className="text-gray-600">Review your dataset and choose delivery options</p>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="mb-4">Order Summary</h3>
            <div className="space-y-3">
              <OrderLine label="847,234 records" price="$847.23" />
              <OrderLine label="Semantic labeling (4 labels)" price="Included" />
              <OrderLine label="PII anonymization" price="Included" />
              <OrderLine label="AI content filtering" price="Included" />
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl text-[#FF4500]">$847.23</span>
                </div>
              </div>
            </div>
          </div>

          {/* Format Selector */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="mb-4">Export Format</h3>
            <div className="space-y-3">
              <FormatOption
                id="jsonl"
                name="JSONL (Newline-delimited JSON)"
                description="Best for streaming and large datasets"
                selected={selectedFormat === "jsonl"}
                onSelect={() => setSelectedFormat("jsonl")}
              />
              <FormatOption
                id="csv"
                name="CSV (Comma-separated values)"
                description="Universal format for spreadsheets"
                selected={selectedFormat === "csv"}
                onSelect={() => setSelectedFormat("csv")}
              />
              <FormatOption
                id="parquet"
                name="Parquet (Apache Parquet)"
                description="Optimized for analytics and data warehouses"
                selected={selectedFormat === "parquet"}
                onSelect={() => setSelectedFormat("parquet")}
              />
              <FormatOption
                id="api"
                name="API Pull (REST endpoint)"
                description="Programmatic access with authentication"
                selected={selectedFormat === "api"}
                onSelect={() => setSelectedFormat("api")}
              />
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="mb-4">Delivery Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-[#F3F3F5] rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Download link will be sent to this address (typically within 5 minutes)
                </p>
              </div>

              <button className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                <Check className="w-5 h-5" />
                Confirm & Pay
              </button>

              <p className="text-xs text-center text-gray-500">
                Your data will be ready for download within 5 minutes.
                <br />
                All transactions are secure and encrypted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderLine({ label, price }: { label: string; price: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-600">{label}</span>
      <span>{price}</span>
    </div>
  );
}

function FormatOption({ id, name, description, selected, onSelect }: {
  id: string;
  name: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <label className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${selected ? 'border-[#FF4500] bg-[#FFF0EB]' : 'border-gray-200 hover:border-gray-300'}`}>
      <input
        type="radio"
        name="format"
        value={id}
        checked={selected}
        onChange={onSelect}
        className="mt-1"
      />
      <div className="flex-1">
        <div className="font-medium mb-1">{name}</div>
        <div className="text-sm text-gray-600">{description}</div>
      </div>
    </label>
  );
}
