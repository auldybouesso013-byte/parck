"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CarFront, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { demoAccounts, demoSessionKey, homeForRole } from "@/lib/demo-auth";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const account = demoAccounts.find(
      (item) =>
        item.email.toLowerCase() === identifier.trim().toLowerCase() &&
        item.password === password,
    );

    if (!account) {
      setError("Identifiant ou mot de passe incorrect.");
      return;
    }

    const { name, email, role } = account;
    localStorage.setItem(demoSessionKey, JSON.stringify({ name, email, role }));
    router.replace(homeForRole(role));
  }

  return (
    <main className="grid min-h-screen bg-[#f4f5f7] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-[#111827] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-12 -top-12 h-[330px] w-[330px] rounded-full border border-white/[0.06]" />
        <div className="absolute -bottom-44 -left-28 h-[490px] w-[490px] rounded-full border border-[#d4af37]/10" />
        <Brand />
        <div className="relative z-10 max-w-xl pb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e5c95e]">
            <ShieldCheck size={14} /> Gestion de flotte intelligente
          </div>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight xl:text-[48px]">
            Votre flotte automobile,
            <span className="block text-[#d4af37]">sous contrôle.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-gray-400">
            Véhicules, chauffeurs et finances réunis dans un espace conçu pour
            simplifier votre activité au quotidien.
          </p>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[["24", "Véhicules"], ["18", "Chauffeurs"], ["1 espace", "Votre activité"]].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                <div className="text-lg font-bold text-white">{value}</div>
                <div className="mt-1 text-[10px] text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="relative z-10 text-[10px] text-gray-600">© 2026 MopilaGest · Votre flotte, en toute clarté.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-9 lg:hidden"><Brand /></div>
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.13em] text-[#9b7b1f]">Bienvenue sur MopilaGest</p>
            <h2 className="text-[28px] font-bold tracking-tight text-[#171a21]">Connexion</h2>
            <p className="mt-2 text-sm text-gray-500">Connectez-vous à votre espace de gestion.</p>
          </div>

          <form onSubmit={login} className="space-y-5">
            <label className="block text-xs font-semibold text-[#313641]" htmlFor="identifier">
              Identifiant ou adresse e-mail
              <span className="mt-2 flex h-12 items-center gap-3 rounded-lg border border-[#dfe3e8] bg-white px-3.5 transition focus-within:border-[#c39b2b] focus-within:ring-2 focus-within:ring-[#d4af37]/15">
                <Mail size={17} className="text-gray-400" />
                <input id="identifier" autoComplete="username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="nom@entreprise.com" className="h-full w-full bg-transparent text-sm font-normal outline-none placeholder:text-gray-400" required />
              </span>
            </label>
            <label className="block text-xs font-semibold text-[#313641]" htmlFor="password">
              Mot de passe
              <span className="mt-2 flex h-12 items-center gap-3 rounded-lg border border-[#dfe3e8] bg-white px-3.5 transition focus-within:border-[#c39b2b] focus-within:ring-2 focus-within:ring-[#d4af37]/15">
                <LockKeyhole size={17} className="text-gray-400" />
                <input id="password" autoComplete="current-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Votre mot de passe" className="h-full w-full bg-transparent text-sm font-normal outline-none placeholder:text-gray-400" required />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"} className="text-gray-400 hover:text-gray-700">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </span>
            </label>
            <div className="flex justify-end">
              <Link href="/mot-de-passe-oublie" className="text-xs font-semibold text-[#94741a] hover:text-[#654e0c]">Mot de passe oublié ?</Link>
            </div>
            {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700">{error}</p>}
            <button type="submit" className="gold-gradient flex h-12 w-full items-center justify-center rounded-lg text-sm font-bold text-[#221d0c] shadow-sm transition hover:brightness-[.98]">
              Se connecter
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-[#e7e9ed] bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold">Profils de démonstration</p>
              <span className="rounded-full bg-[#fff3c9] px-2 py-1 text-[9px] font-bold uppercase text-[#806512]">Test uniquement</span>
            </div>
            <p className="mt-1.5 text-[10px] leading-4 text-gray-500">Choisissez un profil pour remplir ses identifiants de test.</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {demoAccounts.map((account) => (
                <button key={account.role} type="button" onClick={() => { setIdentifier(account.email); setPassword(account.password); setError(""); }} className="rounded-lg border border-[#e6e8ec] px-2 py-2.5 text-[10px] font-semibold text-gray-600 hover:border-[#d4af37] hover:bg-[#fffdf5]">
                  {account.role === "proprietaire" ? "Propriétaire" : account.role === "admin" ? "Administrateur" : "Chauffeur"}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-[10px] leading-4 text-gray-400">Mode démonstration : ces profils sont temporaires et ne constituent pas des comptes sécurisés.</p>
        </div>
      </section>
    </main>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="gold-gradient flex h-11 w-11 items-center justify-center rounded-xl text-[#111827]">
        <CarFront size={24} strokeWidth={2.4} />
      </div>
      <div>
        <div className="text-[18px] font-bold tracking-tight text-white">MopilaGest</div>
        <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[#d4af37]">Votre flotte automobile</div>
      </div>
    </div>
  );
}
