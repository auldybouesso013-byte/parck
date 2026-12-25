"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { Plus, Search, SlidersHorizontal, Download, MoreHorizontal, Eye, CarFront, MapPinned, X } from "lucide-react";
import { demoVehicles, demoDrivers, financeRows } from "@/lib/demo-data";

const titles: Record<string, [string, string]> = {
  vehicles: ["Véhicules", "Gérez la flotte et suivez l’état de chaque véhicule."],
  drivers: ["Chauffeurs", "Consultez les chauffeurs et leurs affectations."],
  assignments: ["Affectations", "Suivez les véhicules affectés aux chauffeurs."],
  receipts: ["Recettes", "Consultez les recettes journalières et mensuelles."],
  payments: ["Versements", "Enregistrez les encaissements et gérez les reliquats."],
  expenses: ["Dépenses", "Centralisez les charges liées à l’activité."],
  maintenance: ["Maintenance", "Planifiez les entretiens et suivez les réparations."],
  documents: ["Documents", "Gérez les documents administratifs et leurs échéances."],
  gps: ["Carte GPS", "Suivez les véhicules connectés à un équipement compatible."],
  reports: ["Rapports", "Analysez les performances et exportez les résultats."],
  users: ["Utilisateurs", "Configurez les accès de votre équipe."],
  subscription: ["Abonnement", "Votre formule et les informations de facturation."],
  settings: ["Paramètres", "Paramètres de l’entreprise et préférences."],
};

export default function ModulePage() {
  const params = useParams<{ module: string }>();
  const key = params.module;
  const [title, subtitle] = titles[key] ?? ["Module MopilaGest", "Interface de démonstration."];
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Tous les statuts");
  const [modalOpen, setModalOpen] = useState(false);

  const addLabels: Record<string, string> = {
    vehicles: "Ajouter un véhicule", drivers: "Ajouter un chauffeur", assignments: "Nouvelle affectation",
    receipts: "Nouvelle recette", payments: "Nouveau versement", expenses: "Nouvelle dépense",
    maintenance: "Planifier un entretien", documents: "Ajouter un document",
  };

  const vehicles = demoVehicles.filter((vehicle) =>
    `${vehicle.plate} ${vehicle.brand} ${vehicle.model} ${vehicle.driver}`.toLowerCase().includes(search.toLowerCase()) &&
    (status === "Tous les statuts" || vehicle.status === status)
  );

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><div className="mb-1 flex items-center gap-2"><p className="text-xs text-[#9b7b1f]">Gestion MopilaGest</p><span className="rounded-full bg-[#fff2c7] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#806512]">Démonstration</span></div><h1 className="text-[24px] font-bold tracking-tight sm:text-[28px]">{title}</h1><p className="mt-1 text-xs text-gray-500">{subtitle}</p></div>
        {addLabels[key] && <button onClick={() => setModalOpen(true)} className="gold-gradient flex h-10 items-center gap-2 self-start rounded-lg px-3.5 text-xs font-bold text-[#221d0c] shadow-sm sm:self-auto"><Plus size={16}/>{addLabels[key]}</button>}
      </div>

      {key === "gps" ? <GpsView /> : key === "subscription" ? <SubscriptionView /> : key === "settings" ? <SettingsView /> :
        <section className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-white/[0.07] dark:bg-[#1d2028]">
          <div className="flex flex-col gap-3 border-b border-[#edf0f3] p-4 dark:border-white/[0.07] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex max-w-sm flex-1 items-center gap-2 rounded-lg border border-[#e5e7eb] bg-[#f8f9fb] px-3 py-2 dark:border-white/[0.08] dark:bg-white/[0.04]"><Search size={15} className="text-gray-400"/><input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full border-0 bg-transparent text-xs outline-none" placeholder={`Rechercher dans ${title.toLowerCase()}...`}/></div>
            <div className="flex gap-2">{key === "vehicles" && <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-9 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[11px] outline-none dark:border-white/[0.08] dark:bg-[#262a33]"><option>Tous les statuts</option><option>En circulation</option><option>Disponible</option><option>En panne</option><option>Maintenance</option></select>}<button className="flex h-9 items-center gap-2 rounded-lg border border-[#e5e7eb] px-3 text-[11px] font-semibold text-gray-600 dark:border-white/[0.08] dark:text-gray-300"><SlidersHorizontal size={14}/>Filtrer</button><button className="flex h-9 items-center gap-2 rounded-lg border border-[#e5e7eb] px-3 text-[11px] font-semibold text-gray-600 dark:border-white/[0.08] dark:text-gray-300"><Download size={14}/>Exporter</button></div>
          </div>
          {key === "vehicles" ? <VehiclesTable vehicles={vehicles}/> : key === "drivers" ? <DriversTable search={search}/> : key === "payments" || key === "receipts" ? <FinanceTable/> : <GenericTable/>}
        </section>
      }

      {modalOpen && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111827]/55 p-4 backdrop-blur-sm"><div className="w-full max-w-lg rounded-xl bg-white shadow-2xl dark:bg-[#1d2028]"><div className="flex items-center justify-between border-b border-[#edf0f3] px-5 py-4 dark:border-white/[0.07]"><div><h2 className="text-sm font-bold">{addLabels[key]}</h2><p className="mt-1 text-[10px] text-gray-500">Saisie locale — aucune donnée n’est enregistrée.</p></div><button onClick={() => setModalOpen(false)} className="rounded-lg p-2 text-gray-400"><X size={18}/></button></div><div className="grid gap-4 p-5 sm:grid-cols-2"><label className="text-[11px] font-semibold sm:col-span-2">Libellé<input className="mt-2 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-xs outline-none" placeholder="Ex. CG 1267 AB"/></label><label className="text-[11px] font-semibold">Montant / date<input className="mt-2 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-xs outline-none" placeholder="15 000 FCFA"/></label><label className="text-[11px] font-semibold">Statut<select className="mt-2 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-xs"><option>Actif</option><option>En attente</option><option>Clos</option></select></label></div><div className="flex justify-end gap-2 border-t border-[#edf0f3] px-5 py-4 dark:border-white/[0.07]"><button onClick={() => setModalOpen(false)} className="h-9 rounded-lg border border-[#e5e7eb] px-4 text-[11px] font-semibold dark:border-white/10">Annuler</button><button onClick={() => setModalOpen(false)} className="gold-gradient h-9 rounded-lg px-4 text-[11px] font-bold text-[#221d0c]">Enregistrer</button></div></div></div>}
    </div>
  );
}

function VehiclesTable({ vehicles }: { vehicles: typeof demoVehicles }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-[0.08em] text-gray-400 dark:border-white/[0.07]"><th className="px-5 py-3">Véhicule</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Chauffeur</th><th className="px-4 py-3">Kilométrage</th><th className="px-4 py-3">Statut</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody>{vehicles.map((vehicle) => <tr key={vehicle.id} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]"><td className="px-5 py-3"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f3f4f6] text-gray-500 dark:bg-white/[0.06]"><CarFront size={17}/></div><div><p className="font-bold">{vehicle.plate}</p><p className="mt-0.5 text-[9px] text-gray-500">{vehicle.brand} {vehicle.model}</p></div></div></td><td className="px-4 py-3">{vehicle.type}</td><td className="px-4 py-3">{vehicle.driver}</td><td className="px-4 py-3">{vehicle.mileage}</td><td className="px-4 py-3"><StatusBadge status={vehicle.status}/></td><td className="px-5 py-3"><div className="flex justify-end gap-1"><button className="rounded-lg p-2 text-gray-400" title="Consulter"><Eye size={15}/></button><button className="rounded-lg p-2 text-gray-400"><MoreHorizontal size={16}/></button></div></td></tr>)}</tbody></table>{vehicles.length===0 && <div className="py-12 text-center text-xs text-gray-500">Aucun véhicule ne correspond aux filtres.</div>}</div>;
}

function DriversTable({ search }: { search: string }) {
  const drivers = demoDrivers.filter((driver) => `${driver.name} ${driver.phone} ${driver.vehicle}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-[0.08em] text-gray-400 dark:border-white/[0.07]"><th className="px-5 py-3">Chauffeur</th><th className="px-4 py-3">Téléphone</th><th className="px-4 py-3">Véhicule</th><th className="px-4 py-3">Versements</th><th className="px-4 py-3">Statut</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody>{drivers.map((driver) => <tr key={driver.id} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]"><td className="px-5 py-3"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2e7ba] text-[10px] font-bold text-[#806512]">{driver.initials}</div><span className="font-bold">{driver.name}</span></div></td><td className="px-4 py-3">{driver.phone}</td><td className="px-4 py-3">{driver.vehicle}</td><td className="px-4 py-3 font-semibold">{driver.payments}</td><td className="px-4 py-3"><StatusBadge status={driver.status}/></td><td className="px-5 py-3 text-right"><button className="rounded-lg p-2 text-gray-400"><MoreHorizontal size={16}/></button></td></tr>)}</tbody></table></div>;
}

function FinanceTable() {
  return <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-[0.08em] text-gray-400 dark:border-white/[0.07]"><th className="px-5 py-3">Date</th><th className="px-4 py-3">Véhicule</th><th className="px-4 py-3">Attendu</th><th className="px-4 py-3">Versé</th><th className="px-4 py-3">Reliquat</th><th className="px-5 py-3">Statut</th></tr></thead><tbody>{financeRows.map((row) => <tr key={row.vehicle} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]"><td className="px-5 py-3">{row.date}</td><td className="px-4 py-3 font-bold">{row.vehicle}</td><td className="px-4 py-3">{row.expected.toLocaleString("fr-FR")} FCFA</td><td className="px-4 py-3 font-semibold">{row.received.toLocaleString("fr-FR")} FCFA</td><td className="px-4 py-3 font-semibold text-[#b45d43]">{row.balance.toLocaleString("fr-FR")} FCFA</td><td className="px-5 py-3"><StatusBadge status={row.status}/></td></tr>)}</tbody></table></div>;
}

function GenericTable() {
  const rows=[["CG 1267 AB","Toyota Corolla","25 déc. 2026","Actif"],["CG 4512 CD","Hyundai Accent","27 déc. 2026","À venir"],["CG 7834 EF","Kia Rio","30 déc. 2026","En cours"]];
  return <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead><tr className="border-b border-[#edf0f3] text-[9px] uppercase tracking-[0.08em] text-gray-400 dark:border-white/[0.07]"><th className="px-5 py-3">Référence</th><th className="px-4 py-3">Élément</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Statut</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody>{rows.map((row)=><tr key={row[0]} className="border-b border-[#f1f2f4] text-[11px] last:border-0 dark:border-white/[0.05]"><td className="px-5 py-3 font-bold">{row[0]}</td><td className="px-4 py-3">{row[1]}</td><td className="px-4 py-3">{row[2]}</td><td className="px-4 py-3"><StatusBadge status={row[3]}/></td><td className="px-5 py-3 text-right"><button className="rounded-lg p-2 text-gray-400"><MoreHorizontal size={16}/></button></td></tr>)}</tbody></table></div>;
}

function StatusBadge({status}:{status:string}) {
  const positive=["Disponible","Actif","Réglé"].includes(status), warning=["Maintenance","À venir","Reliquat","En attente"].includes(status);
  return <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${positive?"bg-[#edf8f1] text-[#397455]":warning?"bg-[#fff5d6] text-[#806512]":"bg-[#fff0eb] text-[#a44f32]"}`}>{status}</span>;
}

function GpsView() {
  return <div className="grid min-h-[560px] overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#e9ecef] lg:grid-cols-[250px_1fr]"><div className="bg-white p-4 dark:bg-[#1d2028]"><p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-gray-400">Flotte GPS</p>{demoVehicles.map((vehicle)=><div key={vehicle.id} className="mb-2 rounded-lg border border-[#edf0f3] p-3 text-[11px] dark:border-white/[0.07]"><div className="font-bold">{vehicle.plate}</div><div className="mt-1 text-[9px] text-gray-500">Véhicule non connecté</div></div>)}</div><div className="relative flex items-center justify-center bg-[radial-gradient(circle_at_center,#dfe5e8_1px,transparent_1px)] bg-[size:18px_18px]"><div className="max-w-sm rounded-xl border border-[#e5e7eb] bg-white p-5 text-center shadow-lg dark:border-white/10 dark:bg-[#1d2028]"><MapPinned size={28} className="mx-auto mb-3 text-[#9b7b1f]"/><p className="text-sm font-bold">Aucun traceur connecté</p><p className="mt-2 text-[11px] leading-5 text-gray-500">La carte affichera uniquement les positions transmises par un équipement ou fournisseur GPS compatible.</p></div></div></div>;
}

function SubscriptionView() {
  const plans=[{name:"STARTER",price:"5 000",limit:"5 véhicules"},{name:"BUSINESS",price:"10 000",limit:"20 véhicules"},{name:"ENTERPRISE",price:"15 000",limit:"50 véhicules"}];
  return <div className="grid gap-4 md:grid-cols-3">{plans.map((plan)=><div key={plan.name} className={`rounded-xl border p-5 ${plan.name==="BUSINESS"?"border-[#d4af37] bg-[#fffdf6]":"border-[#e5e7eb] bg-white"} dark:bg-[#1d2028]`}><p className="text-xs font-bold text-[#9b7b1f]">{plan.name}</p><div className="mt-4"><span className="text-2xl font-bold">{plan.price}</span><span className="ml-1 text-xs text-gray-500">FCFA / mois</span></div><p className="mt-4 border-t border-[#edf0f3] pt-4 text-xs text-gray-600 dark:border-white/[0.07]">{plan.limit}</p><button className={`mt-5 h-9 w-full rounded-lg text-[11px] font-bold ${plan.name==="BUSINESS"?"gold-gradient text-[#221d0c]":"border border-[#e5e7eb] text-gray-600 dark:border-white/10"}`}>{plan.name==="BUSINESS"?"Formule actuelle":"Choisir"}</button></div>)}</div>;
}

function SettingsView() {
  return <div className="grid gap-4 md:grid-cols-2"><section className="rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><h2 className="text-sm font-bold">Entreprise</h2><div className="mt-4 space-y-3"><label className="block text-[11px] font-semibold">Nom de l’entreprise<input className="mt-2 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-xs" defaultValue="Transports Mbongo"/></label><label className="block text-[11px] font-semibold">Devise<select className="mt-2 h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-xs"><option>FCFA</option></select></label></div></section><section className="rounded-xl border border-[#e5e7eb] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1d2028]"><h2 className="text-sm font-bold">Préférences</h2><p className="mt-3 text-xs leading-5 text-gray-500">Configurez les notifications et les formats d’export lorsque les paramètres serveur seront disponibles.</p></section></div>;
}
