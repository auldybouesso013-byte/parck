"use client";

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CarFront, Users, TrendingUp, TrendingDown, WalletCards, AlertTriangle, Wrench, ArrowUpRight, CalendarDays, Plus, ChevronDown, MoreHorizontal } from "lucide-react";
import { chartData, financeRows } from "@/lib/demo-data";

const stats = [
  { label: "Véhicules", value: "24", change: "+2 ce mois", icon: CarFront, tone: "bg-[#edf3ff] text-[#3d63a8]" },
  { label: "Chauffeurs actifs", value: "18", change: "3 en congé", icon: Users, tone: "bg-[#edf9f3] text-[#397455]" },
  { label: "Recettes du mois", value: "3 842 500", unit: "FCFA", change: "+12,4%", icon: TrendingUp, tone: "bg-[#fff7df] text-[#806512]" },
  { label: "Dépenses du mois", value: "1 126 800", unit: "FCFA", change: "-5,2%", icon: TrendingDown, tone: "bg-[#fff0eb] text-[#a44f32]" },
];

export default function DashboardPage({ role = "proprietaire" }: { role?: "proprietaire" | "admin" }) {
  const [period, setPeriod] = useState("7 derniers jours");
  const [chartView, setChartView] = useState<"evolution" | "comparison">("evolution");

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2"><p className="text-xs font-medium text-[#9b7b1f]">Lundi 25 décembre 2026</p><span className="rounded-full bg-[#fff2c7] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#806512]">Démonstration</span></div>
          <h1 className="text-[24px] font-bold tracking-tight text-[#171a21] dark:text-white sm:text-[28px]">{role === "admin" ? "Tableau de bord opérationnel" : "Tableau de bord"}</h1>
          <p className="mt-1 text-xs text-gray-500">Voici la situation actuelle de votre flotte.</p>
        </div>
        <div className="flex gap-2">
          <select value={period} onChange={(event) => setPeriod(event.target.value)} className="h-10 rounded-lg border border-[#dde1e7] bg-white px-3 text-xs font-semibold text-[#4b5563] shadow-sm dark:border-white/10 dark:bg-[#1d2028] dark:text-gray-200"><option>7 derniers jours</option><option>30 derniers jours</option><option>Ce mois</option></select>
          <button className="gold-gradient flex h-10 items-center gap-2 rounded-lg px-3.5 text-xs font-bold text-[#221d0c] shadow-sm"><Plus size={16} /> Nouveau versement</button>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => { const Icon = item.icon; return (
          <div key={item.label} className="rounded-xl border border-[#e5e7eb] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,.03)] dark:border-white/[0.07] dark:bg-[#1d2028]">
            <div className="mb-4 flex items-start justify-between"><div className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.tone}`}><Icon size={18} /></div><button className="text-gray-400" aria-label={`Options pour ${item.label}`}><MoreHorizontal size={18} /></button></div>
            <p className="text-[11px] font-medium text-gray-500">{item.label}</p><div className="mt-1 flex items-baseline gap-1.5"><span className="text-[21px] font-bold tracking-tight">{item.value}</span>{item.unit && <span className="text-[10px] font-bold text-gray-400">{item.unit}</span>}</div><p className={`mt-2 text-[10px] font-semibold ${item.change.startsWith("-") ? "text-[#b56a52]" : "text-[#4d805f]"}`}>{item.change}</p>
          </div>
        ); })}
      </div>

      <div className="mb-5 grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,.75fr)]">
        <section className="rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-white/[0.07] dark:bg-[#1d2028] sm:p-5">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-bold">Performance financière</h2><p className="mt-1 text-[10px] text-gray-500">Recettes encaissées et dépenses</p></div><div className="flex rounded-lg bg-[#f4f5f7] p-1 dark:bg-white/[0.05]"><button onClick={() => setChartView("evolution")} className={`rounded-md px-3 py-1.5 text-[10px] font-semibold ${chartView === "evolution" ? "bg-white shadow-sm dark:bg-[#30343d]" : "text-gray-500"}`}>Évolution</button><button onClick={() => setChartView("comparison")} className={`rounded-md px-3 py-1.5 text-[10px] font-semibold ${chartView === "comparison" ? "bg-white shadow-sm dark:bg-[#30343d]" : "text-gray-500"}`}>Comparaison</button></div></div>
          <div className="h-[265px]"><ResponsiveContainer width="100%" height="100%">{chartView === "evolution" ? <AreaChart data={chartData} margin={{ top: 8, right: 5, left: -22, bottom: 0 }}><defs><linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#d4af37" stopOpacity={0.28}/><stop offset="95%" stopColor="#d4af37" stopOpacity={0.02}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f3"/><XAxis dataKey="name" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false}/><YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`}/><Tooltip formatter={(value) => [`${Number(value).toLocaleString("fr-FR")} FCFA`]}/><Area type="monotone" dataKey="recettes" name="Recettes encaissées" stroke="#b88912" strokeWidth={2.5} fill="url(#goldFill)"/><Area type="monotone" dataKey="depenses" name="Dépenses" stroke="#9aa3af" strokeWidth={1.8} fill="transparent"/></AreaChart> : <BarChart data={chartData} margin={{ top: 8, right: 5, left: -22, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f3"/><XAxis dataKey="name" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false}/><YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`}/><Tooltip formatter={(value) => [`${Number(value).toLocaleString("fr-FR")} FCFA`]}/><Legend wrapperStyle={{ fontSize: "10px" }}/><Bar dataKey="recettes" name="Recettes" fill="#d4af37" radius={[4,4,0,0]}/><Bar dataKey="depenses" name="Dépenses" fill="#aeb5bf" radius={[4,4,0,0]}/></BarChart>}</ResponsiveContainer></div>
        </section>
        <section className="rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-white/[0.07] dark:bg-[#1d2028] sm:p-5"><div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-bold">Situation des véhicules</h2><button className="text-[10px] font-semibold text-[#9b7b1f]">Voir tout</button></div><div className="space-y-2.5">{[["En circulation","14","bg-[#4f7e63]","58%"],["Disponibles","6","bg-[#d4af37]","25%"],["En maintenance","2","bg-[#7a8594]","8%"],["En panne","2","bg-[#bb6a4e]","8%"]].map(([label,count,color,percentage]) => <div key={label} className="rounded-lg border border-[#edf0f3] p-3 dark:border-white/[0.07]"><div className="mb-2 flex items-center justify-between"><div className="flex items-center gap-2 text-[11px] font-medium"><span className={`h-2 w-2 rounded-full ${color}`}/>{label}</div><span className="text-xs font-bold">{count}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-white/[0.07]"><div className={`h-full rounded-full ${color}`} style={{width:percentage}}/></div></div>)}</div></section>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,.75fr)]">
        <section className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-white/[0.07] dark:bg-[#1d2028]"><div className="flex items-center justify-between border-b border-[#edf0f3] px-5 py-4 dark:border-white/[0.07]"><div><h2 className="text-sm font-bold">Versements récents</h2><p className="mt-1 text-[10px] text-gray-500">Enregistrement du 25 décembre</p></div><button className="text-[10px] font-semibold text-[#9b7b1f]">Voir tous les versements</button></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-[0.08em] text-gray-400 dark:border-white/[0.07]"><th className="px-5 py-3 font-bold">Véhicule</th><th className="px-4 py-3 font-bold">Chauffeur</th><th className="px-4 py-3 font-bold">Attendu</th><th className="px-4 py-3 font-bold">Versé</th><th className="px-4 py-3 font-bold">Reliquat</th><th className="px-5 py-3 font-bold">Statut</th></tr></thead><tbody>{financeRows.map((row) => <tr key={row.vehicle} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]"><td className="px-5 py-3 font-bold">{row.vehicle}</td><td className="px-4 py-3 text-gray-600 dark:text-gray-300">{row.driver}</td><td className="px-4 py-3">{row.expected.toLocaleString("fr-FR")}</td><td className="px-4 py-3 font-semibold">{row.received.toLocaleString("fr-FR")}</td><td className={`px-4 py-3 font-semibold ${row.balance>0?"text-[#b45d43]":"text-gray-400"}`}>{row.balance.toLocaleString("fr-FR")} FCFA</td><td className="px-5 py-3"><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${row.status==="Réglé"?"bg-[#edf8f1] text-[#397455]":row.status==="Reliquat"?"bg-[#fff5d6] text-[#806512]":"bg-[#fff0eb] text-[#a44f32]"}`}>{row.status}</span></td></tr>)}</tbody></table></div></section>
        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-bold">Alertes importantes</h2><span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b45d43] px-1 text-[9px] font-bold text-white">3</span></div><div className="space-y-2.5"><div className="flex gap-3 rounded-lg border border-[#f1e5b6] bg-[#fffaf0] p-3 dark:border-[#806512]/30 dark:bg-[#806512]/10"><AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#9b7b1f]"/><div><p className="text-[10px] font-bold">Assurance à renouveler</p><p className="mt-1 text-[9px] text-gray-500">CG 4512 CD · expire dans 8 jours</p></div></div><div className="flex gap-3 rounded-lg border border-[#eadfdc] bg-[#fff9f7] p-3 dark:border-white/[0.07] dark:bg-white/[0.03]"><Wrench size={16} className="mt-0.5 shrink-0 text-[#a44f32]"/><div><p className="text-[10px] font-bold">Entretien prévu</p><p className="mt-1 text-[9px] text-gray-500">CG 7834 EF · vidange urgente</p></div></div><div className="flex gap-3 rounded-lg border border-[#dde8e1] bg-[#f6fbf8] p-3 dark:border-white/[0.07] dark:bg-white/[0.03]"><WalletCards size={16} className="mt-0.5 shrink-0 text-[#397455]"/><div><p className="text-[10px] font-bold">Reliquat à encaisser</p><p className="mt-1 text-[9px] text-gray-500">21 000 FCFA restent à payer</p></div></div></div><button className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-[#e5e7eb] py-2.5 text-[10px] font-semibold text-gray-600 dark:border-white/[0.08] dark:text-gray-300">Voir toutes les alertes <ArrowUpRight size={12}/></button></section>
      </div>
    </div>
  );
}
