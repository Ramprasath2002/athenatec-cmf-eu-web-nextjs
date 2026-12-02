"use client";

import { useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

export default function PortugalContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: "Critical Manufacturing MES Implementation",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.message || "Failed to submit request. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="text-xl font-bold text-emerald-900">Message Received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-emerald-700">
          Thank you for reaching out to Athena Technology Europe. Our Critical Manufacturing MES
          desk will review your inquiry and contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Ana Silva"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Work Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="ana.silva@company.eu"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Company / Organization *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            placeholder="European Manufacturing Plant"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+351 912 345 678"
            className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="interest"
          className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
        >
          Primary Critical Manufacturing MES Interest
        </label>
        <select
          id="interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
        >
          <option value="Critical Manufacturing MES Implementation">
            Critical Manufacturing MES Implementation
          </option>
          <option value="CM MES Templatization Solution">
            CM MES Templatization Solution
          </option>
          <option value="OneFab, Connect IoT & Fab Live">
            OneFab, Connect IoT &amp; Fab Live
          </option>
          <option value="CM MES Upgrades & Legacy Migration">
            CM MES Upgrades &amp; Legacy Migration
          </option>
          <option value="CM MES Customization & Reporting">
            CM MES Customization &amp; Reporting
          </option>
          <option value="Post Go-Live Support & Training">
            Post Go-Live Support &amp; Training
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-700"
        >
          Project Details / Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your Critical Manufacturing MES scope, target version (v7.2–10.x), and timeline..."
          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#0092d6] focus:outline-none focus:ring-1 focus:ring-[#0092d6]"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0f2547] py-3 text-sm font-semibold text-white transition hover:bg-[#0092d6] disabled:opacity-70 cursor-pointer"
        >
          {status === "submitting" ? (
            <span>Sending...</span>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <Send size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
