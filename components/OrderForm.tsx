"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";

type ProgramKey = "indywidualny-trening" | "swiadome-odzywianie";

export default function OrderForm({ program }: { program: ProgramKey }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { t } = useI18n();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (name.trim().length < 2) return setError(t("orderForm.errorName"));
    if (phone.trim().length < 6) return setError(t("orderForm.errorPhone"));

    setLoading(true);
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ program, name, email, phone, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || t("orderForm.errorGeneric"));
      setSuccess(t("orderForm.success"));
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-semibold">{t("orderForm.title")}</h3>
      <p className="mt-1 text-white/60 text-sm">{t("orderForm.subtitle")}</p>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-white/70">{t("orderForm.name")}</label>
          <input
            className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-white placeholder-white/40"
            placeholder={t("orderForm.placeholderName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm text-white/70">{t("orderForm.phone")}</label>
          <input
            className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-white placeholder-white/40"
            placeholder={t("orderForm.placeholderPhone")}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-white/70">{t("orderForm.email")}</label>
          <input
            type="email"
            className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-white placeholder-white/40"
            placeholder={t("orderForm.placeholderEmail")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-white/70">{t("orderForm.message")}</label>
          <textarea
            className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-white placeholder-white/40"
            placeholder={t("orderForm.placeholderMessage")}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      {success && <p className="mt-3 text-sm text-emerald-300">{success}</p>}

      <button
        type="submit"
        className="mt-4 inline-flex items-center justify-center rounded-2xl bg-violet-600 px-6 py-3 font-semibold shadow-lg hover:bg-violet-500 disabled:opacity-60"
        disabled={loading}
      >
        {loading ? t("orderForm.sending") : t("orderForm.submit")}
      </button>
    </form>
  );
}


