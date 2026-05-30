"use client";

import { useState } from "react";

const ALPHASEND_URL = process.env.NEXT_PUBLIC_ALPHASEND_URL || "http://localhost:3000";
const ALPHASEND_API_KEY = process.env.NEXT_PUBLIC_ALPHASEND_API_KEY || "";

export default function DemoPage() {
  const [form, setForm] = useState({ to: "", subject: "", body: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSend(e) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch(`${ALPHASEND_URL}/api/v1/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ALPHASEND_API_KEY,
        },
        body: JSON.stringify({
          to: form.to,
          subject: form.subject,
          text: form.body,
          html: `<p>${form.body.replace(/\n/g, "<br/>")}</p>`,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage("Email sent successfully!");
        setForm({ to: "", subject: "", body: "" });
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error — is AlphaSend running?");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 mb-4">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">AlphaSend Demo</h1>
          <p className="text-gray-400 mt-1 text-sm">Send a real email via the AlphaSend API</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleSend} className="space-y-4">
            {/* To */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                To
              </label>
              <input
                name="to"
                type="email"
                required
                value={form.to}
                onChange={handleChange}
                placeholder="recipient@example.com"
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                Subject
              </label>
              <input
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Hello from AlphaSend!"
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Body */}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">
                Message
              </label>
              <textarea
                name="body"
                required
                rows={5}
                value={form.body}
                onChange={handleChange}
                placeholder="Type your email message here..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              />
            </div>

            {/* Notification */}
            {status && status !== "sending" && (
              <div className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
                status === "success"
                  ? "bg-emerald-900/30 border border-emerald-800 text-emerald-400"
                  : "bg-red-900/30 border border-red-800 text-red-400"
              }`}>
                {status === "success" ? (
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {status === "sending" ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Send Email
                </>
              )}
            </button>
          </form>
        </div>

        {/* API reference hint */}
        <p className="text-center text-xs text-gray-600 mt-4">
          Powered by{" "}
          <code className="text-indigo-500 font-mono">POST {ALPHASEND_URL}/api/v1/send</code>
        </p>
      </div>
    </div>
  );
}
