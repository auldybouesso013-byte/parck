"use client";

import { FormEvent, useState } from "react";
import { useParams } from "next/navigation";
import { CarFront, CircleAlert, ReceiptText, CheckCircle2 } from "lucide-react";

const payments = [
  ["25 déc. 2026", "15 000 FCFA", "9 000 FCFA", "6 000 FCFA"],
  ["24 déc. 2026", "15 000 FCFA", "15 000 FCFA", "0 FCFA"],
  ["23 déc. 2026", "15 000 FCFA", "15 000 FCFA", "0 FCFA"],
  ["22 déc. 2026", "15 000 FCFA", "12 000 FCFA", "3 000 FCFA"],
];

export default function DriverSection() {
  const { module } = useParams<{ module: string }>();
  const [sent, setSent] = useState(false);

  if (module === "vehicule") return <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6"><h1 className="text-2xl font-bold">Mon véhicule</h1><p className="mt-1 text-xs text-gray-500">Détails du véhicule qui vous est affecté.</p><section className="mt-5 rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><div className="flex items-center gap-4"><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f0f1f3] text-gray-600"><CarFront size={28}/></div><div><p className="text-base font-bold">Kia Rio</p><p className="mt-1 text-xs text-gray-500">CG 7834 EF · Bleu</p></div></div><div className="mt-5 grid grid-cols-2 gap-3"><Detail label="Kilométrage" value="102 410 km"/><Detail label="Statut" value="En panne"/><Detail label="Versement quotidien" value="15 000 FCFA"/><Detail label="Gestionnaire" value="Marie Nguesso"/></div><p className="mt-4 rounded-lg bg-[#fff9e6] p-3 text-[11px] leading-5 text-[#68520d]">En cas de panne, utilisez le formulaire « Signaler un incident » pour prévenir votre gestionnaire.</p></section></div>;

  if (module === "versements") return <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6"><h1 className="text-2xl font-bold">Mes versements</h1><p className="mt-1 text-xs text-gray-500">Historique personnel de vos versements et reliquats.</p><section className="mt-5 overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-white/[0.07] dark:bg-[#1d2028]"><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-wide text-gray-400 dark:border-white/[0.07]"><th className="px-4 py-3">Date</th><th className="px-4 py-3">Attendu</th><th className="px-4 py-3">Versé</th><th className="px-4 py-3">Reliquat</th></tr></thead><tbody>{payments.map((row)=><tr key={row[0]} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]">{row.map((cell,index)=><td key={cell} className={`px-4 py-3 ${index===0?"font-semibold":index===3&&cell!=="0 FCFA"?"font-bold text-[#a44f32]":""}`}>{cell}</td>)}</tr>)}</tbody></table></div></section></div>;

  if (module === "profil") return <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6"><h1 className="text-2xl font-bold">Mon profil</h1><p className="mt-1 text-xs text-gray-500">Vos informations personnelles.</p><section className="mt-5 rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f2e7ba] text-sm font-bold text-[#806512]">PM</div><div><p className="text-sm font-bold">Patrick Mbemba</p><p className="text-[10px] text-gray-500">Chauffeur · Compte de démonstration</p></div></div><div className="mt-5 grid grid-cols-2 gap-3"><Detail label="Téléphone" value="+242 05 789 11 22"/><Detail label="Permis" value="Catégorie B"/><Detail label="Véhicule affecté" value="CG 7834 EF"/><Detail label="Statut" value="Actif"/></div></section></div>;

  return <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6"><h1 className="text-2xl font-bold">Signaler un incident</h1><p className="mt-1 text-xs text-gray-500">Cette déclaration de démonstration reste locale et n’est pas transmise.</p><form onSubmit={(event: FormEvent<HTMLFormElement>)=>{event.preventDefault();setSent(true);}} className="mt-5 space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><label className="block text-xs font-semibold">Type d’incident<select required className="mt-2 h-11 w-full rounded-lg border border-[#e5e7eb] bg-white px-3 text-xs dark:border-white/10 dark:bg-[#262a33]"><option value="">Choisir un type</option><option>Panne mécanique</option><option>Accident</option><option>Problème de document</option><option>Autre</option></select></label><label className="block text-xs font-semibold">Description<textarea required rows={4} className="mt-2 w-full rounded-lg border border-[#e5e7eb] bg-white p-3 text-xs outline-none dark:border-white/10 dark:bg-[#262a33]" placeholder="Décrivez brièvement la situation..."/></label><button type="submit" className="gold-gradient flex h-11 w-full items-center justify-center gap-2 rounded-lg text-xs font-bold text-[#221d0c]"><CircleAlert size={16}/>Envoyer au gestionnaire</button>{sent&&<p role="status" className="flex items-center gap-2 rounded-lg bg-[#edf8f1] p-3 text-xs font-medium text-[#397455]"><CheckCircle2 size={15}/>Signalement de démonstration enregistré localement.</p>}</form></div>;
}

function Detail({label,value}:{label:string;value:string}) {
  return <div className="rounded-lg bg-[#f7f8fa] p-3 dark:bg-white/[0.04]"><p className="text-[10px] text-gray-500">{label}</p><p className="mt-1 text-xs font-semibold">{value}</p></div>;
}
