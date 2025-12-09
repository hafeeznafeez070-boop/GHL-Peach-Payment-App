"use client";
import { useState } from "react";

export default function ConnectPeachPage() {
  const [merchantId, setMerchantId] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const res = await fetch("/api/peach/connect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ merchantId, apiKey, apiSecret }),
    });

    const data = await res.json();
    setLoading(false);
    if (res.ok) setMessage("✅ Peach Payment connected successfully!");
    else setMessage(`❌ ${data.error}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Connect Peach Payments</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Merchant ID"
            className="border p-2 rounded"
            value={merchantId}
            onChange={(e) => setMerchantId(e.target.value)}
          />
          <input
            type="text"
            placeholder="API Key"
            className="border p-2 rounded"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <input
            type="password"
            placeholder="API Secret"
            className="border p-2 rounded"
            value={apiSecret}
            onChange={(e) => setApiSecret(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Connecting..." : "Connect"}
          </button>
        </form>
        {message && <p className="mt-4 text-center">{message}</p>}
      </div>
    </div>
  );
}
