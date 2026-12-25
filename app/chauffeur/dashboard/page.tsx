"use client";

import Link from "next/link";
import { CarFront, CircleAlert, Clock3, ReceiptText, WalletCards, ChevronRight } from "lucide-react";

const payments = [
  { date: "Aujourd’hui · 25 déc.", amount: 9000, expected: 15000, status: "Partiel" },
  { date: "Hier · 24 déc.", amount: 15000, expected: 15000, status: "Réglé" },
  { date: "23 déc. 2026", amount: 15000, expected: 15000, status: "Réglé" },
];

export default function DriverDashboard() {
  const due = 15000;
  const paid = 9000;
  const balance = due - paid;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="mb-6">
        <p className="mb-1 text-xs font-semibold text-[#9b7b1f]">Espace chauffeur · Démonstration</p>
        <h1 className="text-2xl font-bold tracking-tight">Bonjour, Patrick</h1>
        <p className="mt-1 text-xs text-gray-500">Voici votre activité et votre situation du jour.</p>
      </div>

      <section className="mb-4 rounded-xl bg-[#111827] p-5 text-white sm:p-6">
        <div className="flex items-start justify-between">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">Versement du jour</p><p className="mt-2 text-[27px] font-bold">{due.toLocaleString("fr-FR")} <span className="text-sm font-semibold text-gray-400">FCFA attendus</span></p></div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d4af37] text-[#111827]"><WalletCards size={20}/></div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3"><p className="text-[10px] text-gray-400">Déjà versé</p><p className="mt-1 text-base font-bold">{paid.toLocaleString("fr-FR")} FCFA</p></div>
          <div className="rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 p-3"><p className="text-[10px] text-[#e6d38f]">Reliquat à régler</p><p className="mt-1 text-base font-bold text-[#f3d76f]">{balance.toLocaleString("fr-FR")} FCFA</p></div>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#d4af37]" style={{width:`${(paid / due) * 100}%`}}/></div>
        <p className="mt-2 text-[10px] text-gray-400">Votre historique reste disponible dans Mes versements.</p>
      </section>

      <section className="mb-4 rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-white/[0.07] dark:bg-[#1d2028]">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold">Mon véhicule</h2><Link href="/chauffeur/vehicule" className="flex items-center text-[10px] font-semibold text-[#94741a]">Détails <ChevronRight size={14}/></Link></div>
        <div className="flex items-center gap-3 rounded-lg bg-[#f7f8fa] p-3 dark:bg-white/[0.04]">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e9edf3] text-[#475569] dark:bg-white/[0.08] dark:text-gray-300"><CarFront size={21}/></div>
          <div className="min-w-0 flex-1"><p className="text-xs font-bold">Kia Rio · CG 7834 EF</p><p className="mt-1 text-[10px] text-gray-500">Bleu · 102 410 km</p></div>
          <span className="rounded-full bg-[#fff0eb] px-2 py-1 text-[9px] font-bold text-[#a44f32]">En panne</span>
        </div>
      </section>

      <section className="mb-4 rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-white/[0.07] dark:bg-[#1d2028]">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-bold">Derniers versements</h2><Link href="/chauffeur/versements" className="flex items-center text-[10px] font-semibold text-[#94741a]">Tout voir <ChevronRight size={14}/></Link></div>
        <div className="divide-y divide-[#edf0f3] dark:divide-white/[0.07]">{payments.map((payment) => <div key={payment.date} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f2e7] text-[#94741a]"><ReceiptText size={16}/></div><div className="flex-1"><p className="text-[11px] font-semibold">{payment.date}</p><p className="mt-1 text-[9px] text-gray-500">Attendu {payment.expected.toLocaleString("fr-FR")} FCFA</p></div><div className="text-right"><p className="text-[11px] font-bold">{payment.amount.toLocaleString("fr-FR")} FCFA</p><p className={`mt-1 text-[9px] font-semibold ${payment.status === "Réglé" ? "text-[#397455]" : "text-[#94741a]"}`}>{payment.status}</p></div></div>)}</div>
      </section>

      <Link href="/chauffeur/incident" className="flex items-center gap-3 rounded-xl border border-[#f0d6ce] bg-[#fff9f7] p-4 dark:border-[#a44f32]/30 dark:bg-[#a44f32]/10">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f7e6e0] text-[#a44f32]"><CircleAlert size={18}/></div>
        <div className="flex-1"><p className="text-xs font-bold">Signaler une panne ou un incident</p><p className="mt-1 text-[10px] text-gray-500">Prévenez votre gestionnaire rapidement.</p></div>
        <Clock3 size={16} className="text-gray-400"/>
      </Link>
    </div>
  );
}
